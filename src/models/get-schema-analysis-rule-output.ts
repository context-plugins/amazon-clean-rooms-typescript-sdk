import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRuleSchema, type AnalysisRule } from "./analysis-rule.js";

export type GetSchemaAnalysisRuleOutput = {
  analysisRule: AnalysisRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSchemaAnalysisRuleOutputSchema: Schema<GetSchemaAnalysisRuleOutput> =
  s.object<GetSchemaAnalysisRuleOutput>(
    {
      analysisRule: analysisRuleSchema,
    },
    { additionalProperties: s.json() },
  );
