import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAssociationAnalysisRulePolicyV1Schema,
  type ConfiguredTableAssociationAnalysisRulePolicyV1,
} from "./configured-table-association-analysis-rule-policy-v1.js";

/** Exactly one member is set. */
export type ConfiguredTableAssociationAnalysisRulePolicy = {
  /** Exactly one member is set. */
  v1?: ConfiguredTableAssociationAnalysisRulePolicyV1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAssociationAnalysisRulePolicySchema: Schema<ConfiguredTableAssociationAnalysisRulePolicy> =
  s.object<ConfiguredTableAssociationAnalysisRulePolicy>(
    {
      v1: s.optional(s.lazy(() => configuredTableAssociationAnalysisRulePolicyV1Schema)),
    },
    { additionalProperties: s.json() },
  );
