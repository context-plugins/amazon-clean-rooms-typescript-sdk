import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableAnalysisRulePolicySchema,
  type IntermediateTableAnalysisRulePolicy,
} from "./intermediate-table-analysis-rule-policy.js";

export type MembershipsIntermediateTablesAnalysisRuleRequest = {
  /** The type of analysis rule to create. Currently, only CUSTOM is supported. @default "CUSTOM" */
  analysisRuleType?: "CUSTOM";
  /** Exactly one member is set. */
  analysisRulePolicy: IntermediateTableAnalysisRulePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIntermediateTablesAnalysisRuleRequestSchema: Schema<MembershipsIntermediateTablesAnalysisRuleRequest> =
  s.object<MembershipsIntermediateTablesAnalysisRuleRequest>(
    {
      analysisRuleType: s.defaulted(s.literal("CUSTOM"), "CUSTOM"),
      analysisRulePolicy: intermediateTableAnalysisRulePolicySchema,
    },
    { additionalProperties: s.json() },
  );
