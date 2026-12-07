import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDifferentialPrivacyPrivacyBudgetAggregationSchema,
  type TypeDifferentialPrivacyPrivacyBudgetAggregation,
} from "./type-differential-privacy-privacy-budget-aggregation.js";

export type DifferentialPrivacyPrivacyBudgetAggregation = {
  /** The different types of aggregation functions that you can perform. */
  type: TypeDifferentialPrivacyPrivacyBudgetAggregation;
  /**
   * The maximum number of aggregation functions that you can perform with the given privacy budget.
   */
  maxCount: number;
  /**
   * The remaining number of aggregation functions that can be run with the available privacy
   * budget.
   */
  remainingCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyPrivacyBudgetAggregationSchema: Schema<DifferentialPrivacyPrivacyBudgetAggregation> =
  s.object<DifferentialPrivacyPrivacyBudgetAggregation>(
    {
      type: typeDifferentialPrivacyPrivacyBudgetAggregationSchema,
      maxCount: s.int(),
      remainingCount: s.int(),
    },
    { additionalProperties: s.json() },
  );
