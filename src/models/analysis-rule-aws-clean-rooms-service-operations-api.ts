import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRulePolicySchema, type AnalysisRulePolicy } from "./analysis-rule-policy.js";
import {
  configuredTableAssociationAnalysisRulePolicySchema,
  type ConfiguredTableAssociationAnalysisRulePolicy,
} from "./configured-table-association-analysis-rule-policy.js";
import { consolidatedPolicySchema, type ConsolidatedPolicy } from "./consolidated-policy.js";
import { typeAnalysisRuleSchema, type TypeAnalysisRule } from "./type-analysis-rule.js";

export type AnalysisRuleAwsCleanRoomsServiceOperationsApi = {
  /** The unique ID for the associated collaboration. */
  collaborationId: string;
  /** The type of analysis rule. */
  type: TypeAnalysisRule;
  /** The name for the analysis rule. */
  name: string;
  /** The time the analysis rule was created. */
  createTime: string;
  /** The time the analysis rule was last updated. */
  updateTime: string;
  /** Exactly one member is set. */
  policy: AnalysisRulePolicy;
  /** Exactly one member is set. */
  collaborationPolicy?: ConfiguredTableAssociationAnalysisRulePolicy;
  /** Exactly one member is set. */
  consolidatedPolicy?: ConsolidatedPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRuleAwsCleanRoomsServiceOperationsApiSchema: Schema<AnalysisRuleAwsCleanRoomsServiceOperationsApi> =
  s.object<AnalysisRuleAwsCleanRoomsServiceOperationsApi>(
    {
      collaborationId: s.string(),
      type: typeAnalysisRuleSchema,
      name: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      policy: analysisRulePolicySchema,
      collaborationPolicy: s.optional(s.lazy(() => configuredTableAssociationAnalysisRulePolicySchema)),
      consolidatedPolicy: s.optional(s.lazy(() => consolidatedPolicySchema)),
    },
    { additionalProperties: s.json() },
  );
