import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Additional analyses for the consolidated policy. */
export const AdditionalAnalysesConsolidatedPolicyCustom = {
  Allowed: "ALLOWED",
  Required: "REQUIRED",
  NotAllowed: "NOT_ALLOWED",
} as const;
export type AdditionalAnalysesConsolidatedPolicyCustom =
  | (typeof AdditionalAnalysesConsolidatedPolicyCustom)[keyof typeof AdditionalAnalysesConsolidatedPolicyCustom]
  | (string & {});

export const additionalAnalysesConsolidatedPolicyCustomSchema: EnumSchema<AdditionalAnalysesConsolidatedPolicyCustom> =
  s.enumOf<AdditionalAnalysesConsolidatedPolicyCustom>(AdditionalAnalysesConsolidatedPolicyCustom);
