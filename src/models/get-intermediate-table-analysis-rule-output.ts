import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableAnalysisRuleSchema,
  type IntermediateTableAnalysisRule,
} from "./intermediate-table-analysis-rule.js";

export type GetIntermediateTableAnalysisRuleOutput = {
  analysisRule: IntermediateTableAnalysisRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIntermediateTableAnalysisRuleOutputSchema: Schema<GetIntermediateTableAnalysisRuleOutput> =
  s.object<GetIntermediateTableAnalysisRuleOutput>(
    {
      analysisRule: intermediateTableAnalysisRuleSchema,
    },
    { additionalProperties: s.json() },
  );
