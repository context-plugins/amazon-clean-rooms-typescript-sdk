import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRulePolicyV1Schema, type AnalysisRulePolicyV1 } from "./analysis-rule-policy-v1.js";

/** Exactly one member is set. */
export type AnalysisRulePolicy = {
  /** Exactly one member is set. */
  v1?: AnalysisRulePolicyV1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRulePolicySchema: Schema<AnalysisRulePolicy> = s.object<AnalysisRulePolicy>(
  {
    v1: s.optional(s.lazy(() => analysisRulePolicyV1Schema)),
  },
  { additionalProperties: s.json() },
);
