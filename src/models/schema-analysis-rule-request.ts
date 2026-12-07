import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeSchemaAnalysisRuleRequestSchema,
  type TypeSchemaAnalysisRuleRequest,
} from "./type-schema-analysis-rule-request.js";

export type SchemaAnalysisRuleRequest = {
  /** The name of the analysis rule schema that you are requesting. */
  name: string;
  /** The type of analysis rule schema that you are requesting. */
  type: TypeSchemaAnalysisRuleRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaAnalysisRuleRequestSchema: Schema<SchemaAnalysisRuleRequest> =
  s.object<SchemaAnalysisRuleRequest>(
    {
      name: s.string(),
      type: typeSchemaAnalysisRuleRequestSchema,
    },
    { additionalProperties: s.json() },
  );
