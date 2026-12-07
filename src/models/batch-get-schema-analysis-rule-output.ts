import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisRuleAwsCleanRoomsServiceOperationsApiSchema,
  type AnalysisRuleAwsCleanRoomsServiceOperationsApi,
} from "./analysis-rule-aws-clean-rooms-service-operations-api.js";
import {
  batchGetSchemaAnalysisRuleErrorSchema,
  type BatchGetSchemaAnalysisRuleError,
} from "./batch-get-schema-analysis-rule-error.js";

export type BatchGetSchemaAnalysisRuleOutput = {
  /** The retrieved list of analysis rules. */
  analysisRules: AnalysisRuleAwsCleanRoomsServiceOperationsApi[];
  /**
   * Error reasons for schemas that could not be retrieved. One error is returned for every schema
   * that could not be retrieved.
   */
  errors: BatchGetSchemaAnalysisRuleError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSchemaAnalysisRuleOutputSchema: Schema<BatchGetSchemaAnalysisRuleOutput> =
  s.object<BatchGetSchemaAnalysisRuleOutput>(
    {
      analysisRules: s.array(s.lazy(() => analysisRuleAwsCleanRoomsServiceOperationsApiSchema)),
      errors: s.array(s.lazy(() => batchGetSchemaAnalysisRuleErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
