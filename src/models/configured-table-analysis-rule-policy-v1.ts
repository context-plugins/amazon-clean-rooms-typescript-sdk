import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRuleAggregationSchema, type AnalysisRuleAggregation } from "./analysis-rule-aggregation.js";
import { analysisRuleCustomSchema, type AnalysisRuleCustom } from "./analysis-rule-custom.js";
import { analysisRuleListSchema, type AnalysisRuleList } from "./analysis-rule-list.js";

/** Exactly one member is set. */
export type ConfiguredTableAnalysisRulePolicyV1 = {
  list?: AnalysisRuleList;
  aggregation?: AnalysisRuleAggregation;
  custom?: AnalysisRuleCustom;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAnalysisRulePolicyV1Schema: Schema<ConfiguredTableAnalysisRulePolicyV1> =
  s.object<ConfiguredTableAnalysisRulePolicyV1>(
    {
      list: s.optional(s.lazy(() => analysisRuleListSchema)),
      aggregation: s.optional(s.lazy(() => analysisRuleAggregationSchema)),
      custom: s.optional(s.lazy(() => analysisRuleCustomSchema)),
    },
    { additionalProperties: s.json() },
  );
