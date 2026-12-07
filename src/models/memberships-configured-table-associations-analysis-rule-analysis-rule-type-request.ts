import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAssociationAnalysisRulePolicySchema,
  type ConfiguredTableAssociationAnalysisRulePolicy,
} from "./configured-table-association-analysis-rule-policy.js";

export type MembershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequest = {
  /** Exactly one member is set. */
  analysisRulePolicy: ConfiguredTableAssociationAnalysisRulePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequestSchema: Schema<MembershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequest> =
  s.object<MembershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequest>(
    {
      analysisRulePolicy: configuredTableAssociationAnalysisRulePolicySchema,
    },
    { additionalProperties: s.json() },
  );
