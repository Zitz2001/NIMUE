import { z } from "zod";

import { PathSchema } from "./command-spec.js";

export const GitObjectIdSchema = z.string().regex(/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/i);

const IdSchema = z
  .string()
  .regex(/^[a-z0-9][a-z0-9._-]{0,127}$/);

export const ExecutionContextSchema = z
  .object({
    runId: IdSchema,
    projectId: IdSchema,
    phaseId: IdSchema,
    sliceId: IdSchema.optional(),
    repoRoot: PathSchema,
    worktreePath: PathSchema.optional(),
    branch: PathSchema,
    baselineCommit: GitObjectIdSchema.optional(),
    candidateCommit: GitObjectIdSchema.optional(),
    candidateTree: GitObjectIdSchema.optional(),
  })
  .strict();

export type ExecutionContext = z.infer<typeof ExecutionContextSchema>;
