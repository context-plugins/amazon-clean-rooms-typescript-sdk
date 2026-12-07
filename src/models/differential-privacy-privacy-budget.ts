import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  differentialPrivacyPrivacyBudgetAggregationSchema,
  type DifferentialPrivacyPrivacyBudgetAggregation,
} from "./differential-privacy-privacy-budget-aggregation.js";

export type DifferentialPrivacyPrivacyBudget = {
  /**
   * This information includes the configured epsilon value and the utility in terms of total
   * aggregations, as well as the remaining aggregations.
   */
  aggregations: DifferentialPrivacyPrivacyBudgetAggregation[];
  /** The epsilon value that you configured. */
  epsilon: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyPrivacyBudgetSchema: Schema<DifferentialPrivacyPrivacyBudget> =
  s.object<DifferentialPrivacyPrivacyBudget>(
    {
      aggregations: s.array(s.lazy(() => differentialPrivacyPrivacyBudgetAggregationSchema)),
      epsilon: s.int(),
    },
    { additionalProperties: s.json() },
  );
