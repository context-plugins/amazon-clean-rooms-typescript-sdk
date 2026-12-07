import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAnalysisRuleSchema,
  type ConfiguredTableAnalysisRule,
} from "./configured-table-analysis-rule.js";

export type GetConfiguredTableAnalysisRuleOutput = {
  analysisRule: ConfiguredTableAnalysisRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConfiguredTableAnalysisRuleOutputSchema: Schema<GetConfiguredTableAnalysisRuleOutput> =
  s.object<GetConfiguredTableAnalysisRuleOutput>(
    {
      analysisRule: configuredTableAnalysisRuleSchema,
    },
    { additionalProperties: s.json() },
  );
