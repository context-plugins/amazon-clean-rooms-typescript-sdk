import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AnalysisRuleTypeWithoutAggregation = {
  Custom: "CUSTOM",
} as const;
export type AnalysisRuleTypeWithoutAggregation =
  | (typeof AnalysisRuleTypeWithoutAggregation)[keyof typeof AnalysisRuleTypeWithoutAggregation]
  | (string & {});

export const analysisRuleTypeWithoutAggregationSchema: EnumSchema<AnalysisRuleTypeWithoutAggregation> =
  s.enumOf<AnalysisRuleTypeWithoutAggregation>(AnalysisRuleTypeWithoutAggregation);
