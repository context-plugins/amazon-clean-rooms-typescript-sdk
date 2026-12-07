import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedJobError = {
  /** The message for the protected job error. */
  message: string;
  /** The error code for the protected job. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobErrorSchema: Schema<ProtectedJobError> = s.object<ProtectedJobError>(
  {
    message: s.string(),
    code: s.string(),
  },
  { additionalProperties: s.json() },
);
