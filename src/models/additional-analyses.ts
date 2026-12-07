import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indicator as to whether additional analyses (such as Clean Rooms ML) can be applied to the
 * output of the direct query.
 */
export const AdditionalAnalyses = {
  Allowed: "ALLOWED",
  Required: "REQUIRED",
  NotAllowed: "NOT_ALLOWED",
} as const;
export type AdditionalAnalyses = (typeof AdditionalAnalyses)[keyof typeof AdditionalAnalyses] | (string & {});

export const additionalAnalysesSchema: EnumSchema<AdditionalAnalyses> =
  s.enumOf<AdditionalAnalyses>(AdditionalAnalyses);
