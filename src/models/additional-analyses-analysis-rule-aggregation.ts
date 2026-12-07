import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indicator as to whether additional analyses (such as Clean Rooms ML) can be applied to the
 * output of the direct query. The additionalAnalyses parameter is currently supported for the list
 * analysis rule (AnalysisRuleList) and the custom analysis rule (AnalysisRuleCustom).
 */
export const AdditionalAnalysesAnalysisRuleAggregation = {
  Allowed: "ALLOWED",
  Required: "REQUIRED",
  NotAllowed: "NOT_ALLOWED",
} as const;
export type AdditionalAnalysesAnalysisRuleAggregation =
  | (typeof AdditionalAnalysesAnalysisRuleAggregation)[keyof typeof AdditionalAnalysesAnalysisRuleAggregation]
  | (string & {});

export const additionalAnalysesAnalysisRuleAggregationSchema: EnumSchema<AdditionalAnalysesAnalysisRuleAggregation> =
  s.enumOf<AdditionalAnalysesAnalysisRuleAggregation>(AdditionalAnalysesAnalysisRuleAggregation);
