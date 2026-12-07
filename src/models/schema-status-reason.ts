import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type SchemaStatusReason = {
  /** The schema status reason code. */
  code: Code;
  /** An explanation of the schema status reason code. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaStatusReasonSchema: Schema<SchemaStatusReason> = s.object<SchemaStatusReason>(
  {
    code: codeSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
