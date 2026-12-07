import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAnalysisRulePolicySchema,
  type ConfiguredTableAnalysisRulePolicy,
} from "./configured-table-analysis-rule-policy.js";
import {
  typeConfiguredTableAnalysisRuleSchema,
  type TypeConfiguredTableAnalysisRule,
} from "./type-configured-table-analysis-rule.js";

export type ConfiguredTableAnalysisRule = {
  /** The unique ID for the configured table. */
  configuredTableId: string;
  /** The unique ARN for the configured table. */
  configuredTableArn: string;
  /** Exactly one member is set. */
  policy: ConfiguredTableAnalysisRulePolicy;
  /** The type of configured table analysis rule. */
  type: TypeConfiguredTableAnalysisRule;
  /** The time the configured table analysis rule was created. */
  createTime: string;
  /** The time the configured table analysis rule was last updated. */
  updateTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAnalysisRuleSchema: Schema<ConfiguredTableAnalysisRule> =
  s.object<ConfiguredTableAnalysisRule>(
    {
      configuredTableId: s.string(),
      configuredTableArn: s.string(),
      policy: configuredTableAnalysisRulePolicySchema,
      type: typeConfiguredTableAnalysisRuleSchema,
      createTime: s.string(),
      updateTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
