import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedJobOutputSchema, type ProtectedJobOutput } from "./protected-job-output.js";

export type ProtectedJobResult = {
  /** Exactly one member is set. */
  output: ProtectedJobOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobResultSchema: Schema<ProtectedJobResult> = s.object<ProtectedJobResult>(
  {
    output: protectedJobOutputSchema,
  },
  { additionalProperties: s.json() },
);
