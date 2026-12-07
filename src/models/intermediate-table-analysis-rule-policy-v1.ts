import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableAnalysisRuleCustomSchema,
  type IntermediateTableAnalysisRuleCustom,
} from "./intermediate-table-analysis-rule-custom.js";

/** Exactly one member is set. */
export type IntermediateTableAnalysisRulePolicyV1 = {
  custom?: IntermediateTableAnalysisRuleCustom;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableAnalysisRulePolicyV1Schema: Schema<IntermediateTableAnalysisRulePolicyV1> =
  s.object<IntermediateTableAnalysisRulePolicyV1>(
    {
      custom: s.optional(s.lazy(() => intermediateTableAnalysisRuleCustomSchema)),
    },
    { additionalProperties: s.json() },
  );
