import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAnalysisRulePolicySchema,
  type ConfiguredTableAnalysisRulePolicy,
} from "./configured-table-analysis-rule-policy.js";

export type ConfiguredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRule = {
  /** Exactly one member is set. */
  analysisRulePolicy: ConfiguredTableAnalysisRulePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRuleSchema: Schema<ConfiguredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRule> =
  s.object<ConfiguredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRule>(
    {
      analysisRulePolicy: configuredTableAnalysisRulePolicySchema,
    },
    { additionalProperties: s.json() },
  );
