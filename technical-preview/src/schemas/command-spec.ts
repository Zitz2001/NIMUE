import { z } from "zod";

const BoundedStringSchema = z.string().trim().min(1).max(4096);

export const CommandIdSchema = z
  .string()
  .regex(/^[a-z0-9][a-z0-9._-]{0,127}$/);

export const CommandSpecSchema = z
  .object({
    id: CommandIdSchema,
    executable: z.string().trim().min(1).max(256),
    args: z.array(z.string().max(2048)).max(128),
    cwdScope: z.enum(["repo-root", "worktree"]),
    timeoutMs: z.number().int().positive().max(3_600_000).default(120_000),
  })
  .strict();

export type CommandSpec = z.infer<typeof CommandSpecSchema>;

export const CapabilityIdSchema = CommandIdSchema;
export const PathSchema = BoundedStringSchema;
