import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAssociationAnalysisRulePolicySchema,
  type ConfiguredTableAssociationAnalysisRulePolicy,
} from "./configured-table-association-analysis-rule-policy.js";
import {
  typeConfiguredTableAssociationAnalysisRuleSchema,
  type TypeConfiguredTableAssociationAnalysisRule,
} from "./type-configured-table-association-analysis-rule.js";

export type ConfiguredTableAssociationAnalysisRule = {
  /** The membership identifier for the configured table association analysis rule. */
  membershipIdentifier: string;
  /** The unique identifier for the configured table association. */
  configuredTableAssociationId: string;
  /** The Amazon Resource Name (ARN) of the configured table association. */
  configuredTableAssociationArn: string;
  /** Exactly one member is set. */
  policy: ConfiguredTableAssociationAnalysisRulePolicy;
  /** The type of the configured table association analysis rule. */
  type: TypeConfiguredTableAssociationAnalysisRule;
  /** The creation time of the configured table association analysis rule. */
  createTime: string;
  /** The update time of the configured table association analysis rule. */
  updateTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAssociationAnalysisRuleSchema: Schema<ConfiguredTableAssociationAnalysisRule> =
  s.object<ConfiguredTableAssociationAnalysisRule>(
    {
      membershipIdentifier: s.string(),
      configuredTableAssociationId: s.string(),
      configuredTableAssociationArn: s.string(),
      policy: configuredTableAssociationAnalysisRulePolicySchema,
      type: typeConfiguredTableAssociationAnalysisRuleSchema,
      createTime: s.string(),
      updateTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
