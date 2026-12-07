import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedJobSchema, type ProtectedJob } from "./protected-job.js";

export type StartProtectedJobOutput = {
  protectedJob: ProtectedJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startProtectedJobOutputSchema: Schema<StartProtectedJobOutput> =
  s.object<StartProtectedJobOutput>(
    {
      protectedJob: protectedJobSchema,
    },
    { additionalProperties: s.json() },
  );
