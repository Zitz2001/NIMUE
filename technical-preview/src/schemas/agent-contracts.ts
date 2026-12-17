import { z } from "zod";

import { CommandIdSchema, PathSchema } from "./command-spec.js";
import { ExecutionContextSchema } from "./execution-context.js";

const UniqueArray = <T>(schema: z.ZodType<T>, max: number) =>
  z.array(schema).max(max).superRefine((values, context) => {
    if (new Set(values).size !== values.length) {
      context.addIssue({ code: "custom", message: "Values must be unique" });
    }
  });

const TrimmedString = (max: number) => z.string().trim().min(1).max(max);

export const BackendIdSchema = CommandIdSchema;
export type BackendId = z.infer<typeof BackendIdSchema>;

export const RepoWorkerRoleSchema = z.enum(["plan", "implement", "review", "diagnose", "final-review"]);
export type RepoWorkerRole = z.infer<typeof RepoWorkerRoleSchema>;

const FileListSchema = UniqueArray(PathSchema, 128);
const AcceptanceCriteriaSchema = z
  .array(TrimmedString(512))
  .min(1)
  .max(64)
  .superRefine((values, context) => {
    if (new Set(values).size !== values.length) {
      context.addIssue({ code: "custom", message: "Values must be unique" });
    }
  });
const VerificationCommandIdsSchema = UniqueArray(CommandIdSchema, 32);

export const RepoWorkerTaskSchema = z
  .object({
    schemaVersion: z.literal(1),
    taskId: CommandIdSchema,
    role: RepoWorkerRoleSchema,
    executionContext: ExecutionContextSchema,
    objective: TrimmedString(2048),
    ownedFiles: FileListSchema,
    forbiddenFiles: FileListSchema,
    acceptanceCriteria: AcceptanceCriteriaSchema,
    verificationCommandIds: VerificationCommandIdsSchema,
  })
  .strict()
  .superRefine((task, context) => {
    const owned = new Set(task.ownedFiles);
    if (task.forbiddenFiles.some((file) => owned.has(file))) {
      context.addIssue({ code: "custom", path: ["forbiddenFiles"], message: "Owned and forbidden files must be disjoint" });
    }
  });
export type RepoWorkerTask = z.infer<typeof RepoWorkerTaskSchema>;

export const AgentFindingSchema = z
  .object({
    severity: z.enum(["note", "warning", "error"]),
    code: CommandIdSchema,
    summary: TrimmedString(512),
    file: PathSchema.optional(),
  })
  .strict();
export type AgentFinding = z.infer<typeof AgentFindingSchema>;

export const AgentResultBaseSchema = z
  .object({
    schemaVersion: z.literal(1),
    taskId: CommandIdSchema,
    summary: TrimmedString(512),
    findings: z.array(AgentFindingSchema).max(32),
  })
  .strict();
export type AgentResultBase = z.infer<typeof AgentResultBaseSchema>;

const requireFinding = (findings: AgentFinding[], required: boolean, context: z.RefinementCtx) => {
  if (required && findings.length === 0) {
    context.addIssue({ code: "custom", path: ["findings"], message: "This decision requires at least one finding" });
  }
};

export const PlanSliceSchema = z
  .object({
    id: CommandIdSchema,
    objective: TrimmedString(1024),
    ownedFiles: FileListSchema,
    acceptanceCriteria: AcceptanceCriteriaSchema,
    verificationCommandIds: VerificationCommandIdsSchema,
  })
  .strict();
export type PlanSlice = z.infer<typeof PlanSliceSchema>;

export const PlanResultSchema = AgentResultBaseSchema.extend({
  kind: z.literal("plan"),
  decision: z.enum(["ready", "product-decision-required", "blocked"]),
  slices: z.array(PlanSliceSchema).max(32),
}).superRefine((result, context) => {
  if (new Set(result.slices.map((slice) => slice.id)).size !== result.slices.length) {
    context.addIssue({ code: "custom", path: ["slices"], message: "Slice IDs must be unique" });
  }
  if (result.decision === "ready" && result.slices.length === 0) {
    context.addIssue({ code: "custom", path: ["slices"], message: "Ready plans require at least one slice" });
  }
  if (result.decision !== "ready" && result.slices.length !== 0) {
    context.addIssue({ code: "custom", path: ["slices"], message: "Non-ready plans require no slices" });
  }
  requireFinding(result.findings, result.decision === "blocked", context);
});
export type PlanResult = z.infer<typeof PlanResultSchema>;

export const WorkerResultSchema = AgentResultBaseSchema.extend({
  kind: z.literal("worker"),
  decision: z.enum(["completed", "blocked"]),
  changedFiles: FileListSchema,
}).superRefine((result, context) => {
  requireFinding(result.findings, result.decision === "blocked", context);
}).strict();
export type WorkerResult = z.infer<typeof WorkerResultSchema>;

export const ReviewResultSchema = AgentResultBaseSchema.extend({
  kind: z.literal("review"),
  decision: z.enum(["approve", "approve-with-notes", "request-changes", "product-decision-required", "blocked"]),
}).superRefine((result, context) => {
  requireFinding(result.findings, ["approve-with-notes", "request-changes", "blocked"].includes(result.decision), context);
}).strict();
export type ReviewResult = z.infer<typeof ReviewResultSchema>;

export const DiagnosisResultSchema = AgentResultBaseSchema.extend({
  kind: z.literal("diagnosis"),
  decision: z.enum(["retry", "product-decision-required", "blocked"]),
  classification: z.enum(["contract", "implementation", "validation", "dependency", "security", "operational", "unknown"]),
}).superRefine((result, context) => {
  requireFinding(result.findings, result.decision === "blocked", context);
}).strict();
export type DiagnosisResult = z.infer<typeof DiagnosisResultSchema>;

export const FinalReviewResultSchema = AgentResultBaseSchema.extend({
  kind: z.literal("final-review"),
  decision: z.enum(["approve", "reject", "product-decision-required", "blocked"]),
}).superRefine((result, context) => {
  requireFinding(result.findings, ["reject", "blocked"].includes(result.decision), context);
}).strict();
export type FinalReviewResult = z.infer<typeof FinalReviewResultSchema>;

export const AgentResultSchema = z.discriminatedUnion("kind", [
  PlanResultSchema,
  WorkerResultSchema,
  ReviewResultSchema,
  DiagnosisResultSchema,
  FinalReviewResultSchema,
]);
export type AgentResult = z.infer<typeof AgentResultSchema>;

export type RepoWorkerResultByRole = {
  plan: PlanResult;
  implement: WorkerResult;
  review: ReviewResult;
  diagnose: DiagnosisResult;
  "final-review": FinalReviewResult;
};

export const RepoWorkerResultSchemaByRole = {
  plan: PlanResultSchema,
  implement: WorkerResultSchema,
  review: ReviewResultSchema,
  diagnose: DiagnosisResultSchema,
  "final-review": FinalReviewResultSchema,
} satisfies { [R in RepoWorkerRole]: z.ZodType<RepoWorkerResultByRole[R]> };

export type RepoWorkerTaskForRole<R extends RepoWorkerRole> = RepoWorkerTask & { role: R };

export function parseRepoWorkerResult<R extends RepoWorkerRole>(
  task: RepoWorkerTaskForRole<R>,
  input: unknown,
): RepoWorkerResultByRole[R] {
  const result = RepoWorkerResultSchemaByRole[task.role].parse(input);
  if (result.taskId !== task.taskId) {
    throw new z.ZodError([{ code: "custom", path: ["taskId"], message: "Result taskId must match task taskId" }]);
  }
  return result as RepoWorkerResultByRole[R];
}
