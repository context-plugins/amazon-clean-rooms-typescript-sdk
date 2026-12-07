import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of aggregation function. */
export const TypeDifferentialPrivacyPreviewAggregation = {
  Avg: "AVG",
  Count: "COUNT",
  CountDistinct: "COUNT_DISTINCT",
  Sum: "SUM",
  Stddev: "STDDEV",
} as const;
export type TypeDifferentialPrivacyPreviewAggregation =
  | (typeof TypeDifferentialPrivacyPreviewAggregation)[keyof typeof TypeDifferentialPrivacyPreviewAggregation]
  | (string & {});

export const typeDifferentialPrivacyPreviewAggregationSchema: EnumSchema<TypeDifferentialPrivacyPreviewAggregation> =
  s.enumOf<TypeDifferentialPrivacyPreviewAggregation>(TypeDifferentialPrivacyPreviewAggregation);
