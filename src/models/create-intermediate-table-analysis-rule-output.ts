import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableAnalysisRuleSchema,
  type IntermediateTableAnalysisRule,
} from "./intermediate-table-analysis-rule.js";

export type CreateIntermediateTableAnalysisRuleOutput = {
  analysisRule: IntermediateTableAnalysisRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIntermediateTableAnalysisRuleOutputSchema: Schema<CreateIntermediateTableAnalysisRuleOutput> =
  s.object<CreateIntermediateTableAnalysisRuleOutput>(
    {
      analysisRule: intermediateTableAnalysisRuleSchema,
    },
    { additionalProperties: s.json() },
  );
