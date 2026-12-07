import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableAnalysisRulePolicyV1Schema,
  type IntermediateTableAnalysisRulePolicyV1,
} from "./intermediate-table-analysis-rule-policy-v1.js";

/** Exactly one member is set. */
export type IntermediateTableAnalysisRulePolicy = {
  /** Exactly one member is set. */
  v1?: IntermediateTableAnalysisRulePolicyV1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableAnalysisRulePolicySchema: Schema<IntermediateTableAnalysisRulePolicy> =
  s.object<IntermediateTableAnalysisRulePolicy>(
    {
      v1: s.optional(s.lazy(() => intermediateTableAnalysisRulePolicyV1Schema)),
    },
    { additionalProperties: s.json() },
  );
