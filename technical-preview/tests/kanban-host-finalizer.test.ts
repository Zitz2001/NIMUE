import { describe, expect, it } from "vitest";
import { finalizeWorkerCandidate, type CandidateReconciliation, type HostFinalizationBinding } from "../src/kanban/host-finalizer.js";

const base = "a".repeat(40); const commit = "b".repeat(40); const tree = "c".repeat(40);
const binding: HostFinalizationBinding = {
  taskId: "task-1", repositoryPath: "G:/repo/candidate", branch: "candidate/test",
  baseCommit: base, candidateCommit: commit, candidateTree: tree,
  authorizedPaths: ["src/kanban/host-finalizer.ts", "tests/kanban-host-finalizer.test.ts"],
  requiredVerificationIds: ["typecheck", "test:focused"],
};
const result = { schemaVersion: 1, taskId: "task-1", summary: "Implemented", findings: [], kind: "worker", decision: "completed", changedFiles: ["src/kanban/host-finalizer.ts", "tests/kanban-host-finalizer.test.ts"] };
const reconciliation: CandidateReconciliation = {
  repositoryPath: binding.repositoryPath, branch: binding.branch, head: commit, tree, parent: base,
  changedPaths: result.changedFiles, clean: true,
};
const dependencies = (overrides: Partial<{ reconcile: () => Promise<CandidateReconciliation>; verify: (id: string) => Promise<{ commandId: string; passed: boolean; summary: string }> }> = {}) => ({
  reconcile: overrides.reconcile ?? (async () => reconciliation),
  verify: overrides.verify ?? (async (commandId: string) => ({ commandId, passed: true, summary: `${commandId} passed` })),
});

describe("ADE host worker finalization", () => {
  it("accepts a completed worker with matching binding and authorized scope", async () => {
    const outcome = await finalizeWorkerCandidate(result, binding, dependencies());
    expect(outcome.eligibleForReview).toBe(true);
    expect(outcome.candidateIdentity).toMatchObject({ repositoryPath: binding.repositoryPath, branch: binding.branch, commit, tree, baseCommit: base });
    expect(outcome.verifications.map((item) => item.commandId)).toEqual(binding.requiredVerificationIds);
    expect(outcome.failures).toEqual([]);
  });

  it("denies eligibility for a mismatched candidate binding", async () => {
    const outcome = await finalizeWorkerCandidate(result, { ...binding, candidateCommit: "d".repeat(40) }, dependencies());
    expect(outcome.eligibleForReview).toBe(false);
    expect(outcome.failures).toContain("Reconciled candidate identity does not match trusted binding");
  });

  it("denies unauthorized changed paths", async () => {
    const outOfScope = { ...result, changedFiles: ["src/private.ts"] };
    const outcome = await finalizeWorkerCandidate(outOfScope, binding, dependencies({ reconcile: async () => ({ ...reconciliation, changedPaths: ["src/private.ts"] }) }));
    expect(outcome.eligibleForReview).toBe(false);
    expect(outcome.failures).toContain("Worker changed paths exceed authorized scope");
  });

  it("denies eligibility when required verification fails and preserves its evidence", async () => {
    const outcome = await finalizeWorkerCandidate(result, binding, dependencies({ verify: async (commandId) => ({ commandId, passed: false, summary: "deterministic failure" }) }));
    expect(outcome.eligibleForReview).toBe(false);
    expect(outcome.verifications).toEqual([{ commandId: "typecheck", passed: false, summary: "deterministic failure" }]);
    expect(outcome.failures).toContain("Required verification failed: typecheck: deterministic failure");
  });

  it("only becomes review-eligible after reconciliation and every required verification succeeds", async () => {
    let verifications = 0;
    const outcome = await finalizeWorkerCandidate(result, binding, dependencies({ verify: async (commandId) => { verifications++; return { commandId, passed: true, summary: "passed" }; } }));
    expect(verifications).toBe(binding.requiredVerificationIds.length);
    expect(outcome.eligibleForReview).toBe(true);
    const blocked = await finalizeWorkerCandidate(result, binding, dependencies({ reconcile: async () => { throw new Error("git status unavailable"); } }));
    expect(blocked.eligibleForReview).toBe(false);
    expect(blocked.failures).toContain("Candidate reconciliation failed: git status unavailable");
  });
});
