import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedQueryError = {
  /** A description of why the query failed. */
  message: string;
  /** An error code for the error. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryErrorSchema: Schema<ProtectedQueryError> = s.object<ProtectedQueryError>(
  {
    message: s.string(),
    code: s.string(),
  },
  { additionalProperties: s.json() },
);
