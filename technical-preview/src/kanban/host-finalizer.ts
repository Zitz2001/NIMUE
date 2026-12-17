import { createHash } from "node:crypto";
import { WorkerResultSchema } from "../schemas/agent-contracts.js";

export interface HostFinalizationBinding {
  readonly taskId: string;
  readonly repositoryPath: string;
  readonly branch: string;
  readonly baseCommit: string;
  readonly candidateCommit: string;
  readonly candidateTree: string;
  readonly authorizedPaths: readonly string[];
  readonly requiredVerificationIds: readonly string[];
}

export interface CandidateReconciliation {
  readonly repositoryPath: string;
  readonly branch: string;
  readonly head: string;
  readonly tree: string;
  readonly parent: string;
  readonly changedPaths: readonly string[];
  readonly clean: boolean;
}

export interface VerificationEvidence {
  readonly commandId: string;
  readonly passed: boolean;
  readonly summary: string;
}

export interface HostFinalizerDependencies {
  /** Host-owned Git reconciliation; must inspect the bound worktree, not worker claims. */
  readonly reconcile: (binding: HostFinalizationBinding) => Promise<CandidateReconciliation>;
  /** Host-owned adapter to the project's declared verification command registry. */
  readonly verify: (commandId: string, binding: HostFinalizationBinding) => Promise<VerificationEvidence>;
}

export interface HostFinalizationResult {
  readonly eligibleForReview: boolean;
  readonly candidateIdentity?: {
    readonly id: string;
    readonly repositoryPath: string;
    readonly branch: string;
    readonly commit: string;
    readonly tree: string;
    readonly baseCommit: string;
  };
  readonly reconciled?: CandidateReconciliation;
  readonly verifications: readonly VerificationEvidence[];
  readonly failures: readonly string[];
}

const objectId = /^[0-9a-f]{40}$/;
const validPath = (path: string) => path.length > 0 && !path.startsWith("/") && !path.includes("\\") && !path.split("/").some((part) => part === "" || part === "." || part === "..");
const sorted = (values: readonly string[]) => [...values].sort();
const sameSet = (left: readonly string[], right: readonly string[]) => {
  const a = sorted(left); const b = sorted(right);
  return a.length === b.length && a.every((value, index) => value === b[index]);
};

/** Reconcile and verify a completed worker candidate. No retries, repairs, or Git writes occur here. */
export async function finalizeWorkerCandidate(
  workerResult: unknown,
  binding: HostFinalizationBinding,
  dependencies: HostFinalizerDependencies,
): Promise<HostFinalizationResult> {
  const failures: string[] = [];
  const verifications: VerificationEvidence[] = [];
  let result: ReturnType<typeof WorkerResultSchema.parse> | undefined;

  try { result = WorkerResultSchema.parse(workerResult); }
  catch (error) { failures.push(`Invalid worker result: ${error instanceof Error ? error.message : String(error)}`); }
  if (!binding || typeof binding !== "object") failures.push("Trusted candidate binding is missing");
  else {
    if (!binding.taskId || result?.taskId !== binding.taskId) failures.push("Worker task does not match candidate binding");
    if (!binding.repositoryPath || !binding.branch || !objectId.test(binding.baseCommit) || !objectId.test(binding.candidateCommit) || !objectId.test(binding.candidateTree)) failures.push("Candidate binding identity is invalid");
    if (!binding.authorizedPaths.every(validPath) || new Set(binding.authorizedPaths).size !== binding.authorizedPaths.length) failures.push("Authorized path scope is invalid");
    if (!binding.requiredVerificationIds.every((id) => typeof id === "string" && id.length > 0) || new Set(binding.requiredVerificationIds).size !== binding.requiredVerificationIds.length) failures.push("Required verification declaration is invalid");
    if (result?.decision !== "completed") failures.push("Worker result is not completed");
    if (result && !sameSet(result.changedFiles, result.changedFiles.filter((path) => validPath(path) && binding.authorizedPaths.includes(path)))) failures.push("Worker changed paths exceed authorized scope");
  }

  let reconciled: CandidateReconciliation | undefined;
  if (failures.length === 0) {
    try {
      reconciled = await dependencies.reconcile(binding);
      if (reconciled.repositoryPath !== binding.repositoryPath) failures.push("Reconciled repository does not match trusted binding");
      if (reconciled.branch !== binding.branch || reconciled.head !== binding.candidateCommit || reconciled.tree !== binding.candidateTree || reconciled.parent !== binding.baseCommit) failures.push("Reconciled candidate identity does not match trusted binding");
      if (reconciled.clean !== true) failures.push("Candidate worktree is not clean");
      if (!reconciled.changedPaths.every(validPath) || !sameSet(reconciled.changedPaths, result!.changedFiles)) failures.push("Reconciled changed paths do not match completed worker result");
      if (!reconciled.changedPaths.every((path) => binding.authorizedPaths.includes(path))) failures.push("Reconciled changed paths exceed authorized scope");
    } catch (error) {
      failures.push(`Candidate reconciliation failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  if (failures.length === 0) {
    for (const commandId of binding.requiredVerificationIds) {
      try {
        const evidence = await dependencies.verify(commandId, binding);
        if (evidence.commandId !== commandId || typeof evidence.passed !== "boolean" || typeof evidence.summary !== "string") {
          failures.push(`Verification ${commandId} returned invalid evidence`);
          break;
        }
        verifications.push(Object.freeze({ ...evidence }));
        if (!evidence.passed) failures.push(`Required verification failed: ${commandId}: ${evidence.summary}`);
      } catch (error) {
        failures.push(`Required verification errored: ${commandId}: ${error instanceof Error ? error.message : String(error)}`);
      }
      if (failures.length > 0) break;
    }
  }

  const candidateIdentity = reconciled && {
    id: createHash("sha256").update(JSON.stringify([binding.repositoryPath, binding.branch, reconciled.head, reconciled.tree, reconciled.parent])).digest("hex"),
    repositoryPath: reconciled.repositoryPath,
    branch: reconciled.branch,
    commit: reconciled.head,
    tree: reconciled.tree,
    baseCommit: reconciled.parent,
  };
  return Object.freeze({
    eligibleForReview: failures.length === 0 && Boolean(reconciled) && verifications.length === binding.requiredVerificationIds.length,
    ...(candidateIdentity ? { candidateIdentity: Object.freeze(candidateIdentity) } : {}),
    ...(reconciled ? { reconciled: Object.freeze(reconciled) } : {}),
    verifications: Object.freeze(verifications),
    failures: Object.freeze(failures),
  });
}
