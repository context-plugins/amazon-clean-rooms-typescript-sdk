import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAnalysisRuleSchema,
  type ConfiguredTableAnalysisRule,
} from "./configured-table-analysis-rule.js";

export type UpdateConfiguredTableAnalysisRuleOutput = {
  analysisRule: ConfiguredTableAnalysisRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConfiguredTableAnalysisRuleOutputSchema: Schema<UpdateConfiguredTableAnalysisRuleOutput> =
  s.object<UpdateConfiguredTableAnalysisRuleOutput>(
    {
      analysisRule: configuredTableAnalysisRuleSchema,
    },
    { additionalProperties: s.json() },
  );
