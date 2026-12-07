import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchGetSchemaError = {
  /** An error name for the error. */
  name: string;
  /** An error code for the error. */
  code: string;
  /** An error message for the error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSchemaErrorSchema: Schema<BatchGetSchemaError> = s.object<BatchGetSchemaError>(
  {
    name: s.string(),
    code: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
