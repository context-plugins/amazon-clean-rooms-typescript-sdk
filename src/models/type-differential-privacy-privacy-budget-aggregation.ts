import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The different types of aggregation functions that you can perform. */
export const TypeDifferentialPrivacyPrivacyBudgetAggregation = {
  Avg: "AVG",
  Count: "COUNT",
  CountDistinct: "COUNT_DISTINCT",
  Sum: "SUM",
  Stddev: "STDDEV",
} as const;
export type TypeDifferentialPrivacyPrivacyBudgetAggregation =
  | (typeof TypeDifferentialPrivacyPrivacyBudgetAggregation)[keyof typeof TypeDifferentialPrivacyPrivacyBudgetAggregation]
  | (string & {});

export const typeDifferentialPrivacyPrivacyBudgetAggregationSchema: EnumSchema<TypeDifferentialPrivacyPrivacyBudgetAggregation> =
  s.enumOf<TypeDifferentialPrivacyPrivacyBudgetAggregation>(TypeDifferentialPrivacyPrivacyBudgetAggregation);
