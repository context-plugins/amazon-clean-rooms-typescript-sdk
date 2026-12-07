import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  schemaAnalysisRuleRequestSchema,
  type SchemaAnalysisRuleRequest,
} from "./schema-analysis-rule-request.js";

export type CollaborationsBatchSchemaAnalysisRuleRequest = {
  /** The information that's necessary to retrieve a schema analysis rule. */
  schemaAnalysisRuleRequests: SchemaAnalysisRuleRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationsBatchSchemaAnalysisRuleRequestSchema: Schema<CollaborationsBatchSchemaAnalysisRuleRequest> =
  s.object<CollaborationsBatchSchemaAnalysisRuleRequest>(
    {
      schemaAnalysisRuleRequests: s.array(s.lazy(() => schemaAnalysisRuleRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
