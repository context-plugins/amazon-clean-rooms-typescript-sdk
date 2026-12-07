import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Additional analyses for the consolidated policy list. */
export const AdditionalAnalysesConsolidatedPolicyList = {
  Allowed: "ALLOWED",
  Required: "REQUIRED",
  NotAllowed: "NOT_ALLOWED",
} as const;
export type AdditionalAnalysesConsolidatedPolicyList =
  | (typeof AdditionalAnalysesConsolidatedPolicyList)[keyof typeof AdditionalAnalysesConsolidatedPolicyList]
  | (string & {});

export const additionalAnalysesConsolidatedPolicyListSchema: EnumSchema<AdditionalAnalysesConsolidatedPolicyList> =
  s.enumOf<AdditionalAnalysesConsolidatedPolicyList>(AdditionalAnalysesConsolidatedPolicyList);
