import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAssociationAnalysisRuleAggregationSchema,
  type ConfiguredTableAssociationAnalysisRuleAggregation,
} from "./configured-table-association-analysis-rule-aggregation.js";
import {
  configuredTableAssociationAnalysisRuleCustomSchema,
  type ConfiguredTableAssociationAnalysisRuleCustom,
} from "./configured-table-association-analysis-rule-custom.js";
import {
  configuredTableAssociationAnalysisRuleListSchema,
  type ConfiguredTableAssociationAnalysisRuleList,
} from "./configured-table-association-analysis-rule-list.js";

/** Exactly one member is set. */
export type ConfiguredTableAssociationAnalysisRulePolicyV1 = {
  list?: ConfiguredTableAssociationAnalysisRuleList;
  aggregation?: ConfiguredTableAssociationAnalysisRuleAggregation;
  custom?: ConfiguredTableAssociationAnalysisRuleCustom;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAssociationAnalysisRulePolicyV1Schema: Schema<ConfiguredTableAssociationAnalysisRulePolicyV1> =
  s.object<ConfiguredTableAssociationAnalysisRulePolicyV1>(
    {
      list: s.optional(s.lazy(() => configuredTableAssociationAnalysisRuleListSchema)),
      aggregation: s.optional(s.lazy(() => configuredTableAssociationAnalysisRuleAggregationSchema)),
      custom: s.optional(s.lazy(() => configuredTableAssociationAnalysisRuleCustomSchema)),
    },
    { additionalProperties: s.json() },
  );
