import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableAnalysisRulePolicySchema,
  type IntermediateTableAnalysisRulePolicy,
} from "./intermediate-table-analysis-rule-policy.js";

export type IntermediateTableAnalysisRule = {
  /** The unique identifier of the intermediate table associated with this analysis rule. */
  intermediateTableIdentifier: string;
  /**
   * The Amazon Resource Name (ARN) of the intermediate table associated with this analysis rule.
   */
  intermediateTableArn: string;
  /** Exactly one member is set. */
  analysisRulePolicy: IntermediateTableAnalysisRulePolicy;
  /** The type of the analysis rule. @default "CUSTOM" */
  analysisRuleType?: "CUSTOM";
  /** The time the analysis rule was created. */
  createTime: string;
  /** The time the analysis rule was last updated. */
  updateTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableAnalysisRuleSchema: Schema<IntermediateTableAnalysisRule> =
  s.object<IntermediateTableAnalysisRule>(
    {
      intermediateTableIdentifier: s.string(),
      intermediateTableArn: s.string(),
      analysisRulePolicy: intermediateTableAnalysisRulePolicySchema,
      analysisRuleType: s.defaulted(s.literal("CUSTOM"), "CUSTOM"),
      createTime: s.string(),
      updateTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
