import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeBatchGetSchemaAnalysisRuleErrorSchema,
  type TypeBatchGetSchemaAnalysisRuleError,
} from "./type-batch-get-schema-analysis-rule-error.js";

export type BatchGetSchemaAnalysisRuleError = {
  /** An error name for the error. */
  name: string;
  /** The analysis rule type. */
  type: TypeBatchGetSchemaAnalysisRuleError;
  /** An error code for the error. */
  code: string;
  /** A description of why the call failed. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSchemaAnalysisRuleErrorSchema: Schema<BatchGetSchemaAnalysisRuleError> =
  s.object<BatchGetSchemaAnalysisRuleError>(
    {
      name: s.string(),
      type: typeBatchGetSchemaAnalysisRuleErrorSchema,
      code: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
