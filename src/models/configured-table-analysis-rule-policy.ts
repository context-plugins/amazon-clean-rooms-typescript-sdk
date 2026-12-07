import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAnalysisRulePolicyV1Schema,
  type ConfiguredTableAnalysisRulePolicyV1,
} from "./configured-table-analysis-rule-policy-v1.js";

/** Exactly one member is set. */
export type ConfiguredTableAnalysisRulePolicy = {
  /** Exactly one member is set. */
  v1?: ConfiguredTableAnalysisRulePolicyV1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAnalysisRulePolicySchema: Schema<ConfiguredTableAnalysisRulePolicy> =
  s.object<ConfiguredTableAnalysisRulePolicy>(
    {
      v1: s.optional(s.lazy(() => configuredTableAnalysisRulePolicyV1Schema)),
    },
    { additionalProperties: s.json() },
  );
