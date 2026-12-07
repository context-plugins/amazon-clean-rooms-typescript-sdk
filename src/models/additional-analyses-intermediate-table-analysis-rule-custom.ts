import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The setting that controls whether additional analyses are allowed on the intermediate table. */
export const AdditionalAnalysesIntermediateTableAnalysisRuleCustom = {
  Allowed: "ALLOWED",
  Required: "REQUIRED",
  NotAllowed: "NOT_ALLOWED",
} as const;
export type AdditionalAnalysesIntermediateTableAnalysisRuleCustom =
  | (typeof AdditionalAnalysesIntermediateTableAnalysisRuleCustom)[keyof typeof AdditionalAnalysesIntermediateTableAnalysisRuleCustom]
  | (string & {});

export const additionalAnalysesIntermediateTableAnalysisRuleCustomSchema: EnumSchema<AdditionalAnalysesIntermediateTableAnalysisRuleCustom> =
  s.enumOf<AdditionalAnalysesIntermediateTableAnalysisRuleCustom>(
    AdditionalAnalysesIntermediateTableAnalysisRuleCustom,
  );
