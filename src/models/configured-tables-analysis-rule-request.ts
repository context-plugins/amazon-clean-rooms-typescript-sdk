import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRuleTypeSchema, type AnalysisRuleType } from "./analysis-rule-type.js";
import {
  configuredTableAnalysisRulePolicySchema,
  type ConfiguredTableAnalysisRulePolicy,
} from "./configured-table-analysis-rule-policy.js";

export type ConfiguredTablesAnalysisRuleRequest = {
  /** The type of analysis rule. */
  analysisRuleType: AnalysisRuleType;
  /** Exactly one member is set. */
  analysisRulePolicy: ConfiguredTableAnalysisRulePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTablesAnalysisRuleRequestSchema: Schema<ConfiguredTablesAnalysisRuleRequest> =
  s.object<ConfiguredTablesAnalysisRuleRequest>(
    {
      analysisRuleType: analysisRuleTypeSchema,
      analysisRulePolicy: configuredTableAnalysisRulePolicySchema,
    },
    { additionalProperties: s.json() },
  );
