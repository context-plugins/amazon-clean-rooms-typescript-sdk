import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Additional analyses for the consolidated policy aggregation. */
export const AdditionalAnalysesConsolidatedPolicyAggregation = {
  Allowed: "ALLOWED",
  Required: "REQUIRED",
  NotAllowed: "NOT_ALLOWED",
} as const;
export type AdditionalAnalysesConsolidatedPolicyAggregation =
  | (typeof AdditionalAnalysesConsolidatedPolicyAggregation)[keyof typeof AdditionalAnalysesConsolidatedPolicyAggregation]
  | (string & {});

export const additionalAnalysesConsolidatedPolicyAggregationSchema: EnumSchema<AdditionalAnalysesConsolidatedPolicyAggregation> =
  s.enumOf<AdditionalAnalysesConsolidatedPolicyAggregation>(AdditionalAnalysesConsolidatedPolicyAggregation);
