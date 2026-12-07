import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRuleTypeSchema, type AnalysisRuleType } from "./analysis-rule-type.js";
import {
  configuredTableAssociationAnalysisRulePolicySchema,
  type ConfiguredTableAssociationAnalysisRulePolicy,
} from "./configured-table-association-analysis-rule-policy.js";

export type MembershipsConfiguredTableAssociationsAnalysisRuleRequest = {
  /** The type of analysis rule. */
  analysisRuleType: AnalysisRuleType;
  /** Exactly one member is set. */
  analysisRulePolicy: ConfiguredTableAssociationAnalysisRulePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsConfiguredTableAssociationsAnalysisRuleRequestSchema: Schema<MembershipsConfiguredTableAssociationsAnalysisRuleRequest> =
  s.object<MembershipsConfiguredTableAssociationsAnalysisRuleRequest>(
    {
      analysisRuleType: analysisRuleTypeSchema,
      analysisRulePolicy: configuredTableAssociationAnalysisRulePolicySchema,
    },
    { additionalProperties: s.json() },
  );
