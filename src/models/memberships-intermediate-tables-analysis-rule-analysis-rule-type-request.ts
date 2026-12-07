import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableAnalysisRulePolicySchema,
  type IntermediateTableAnalysisRulePolicy,
} from "./intermediate-table-analysis-rule-policy.js";

export type MembershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequest = {
  /** Exactly one member is set. */
  analysisRulePolicy: IntermediateTableAnalysisRulePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequestSchema: Schema<MembershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequest> =
  s.object<MembershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequest>(
    {
      analysisRulePolicy: intermediateTableAnalysisRulePolicySchema,
    },
    { additionalProperties: s.json() },
  );
