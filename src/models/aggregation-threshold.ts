import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  allowedAggregateExpressionTypeSchema,
  type AllowedAggregateExpressionType,
} from "./allowed-aggregate-expression-type.js";
import { outputColumnThresholdSchema, type OutputColumnThreshold } from "./output-column-threshold.js";

export type AggregationThreshold = {
  /**
   * The identity column, such as user_id, whose distinct values Clean Rooms counts to enforce
   * minimum aggregation thresholds. Currently, you can specify only one column, and its data type
   * must be string, varchar, or char.
   */
  identityColumns: string[];
  /**
   * The minimum number of distinct identities that each query output group must represent. This
   * threshold applies to all output columns in the table. To override this threshold for a specific
   * column, use outputColumnThresholds.
   */
  minimumIdentityCount: number;
  /**
   * The type of aggregation that the threshold enforces. Currently, the only supported value is
   * COUNT_DISTINCT, which counts the distinct values in the identity column.
   *
   * @default "COUNT_DISTINCT"
   */
  type?: "COUNT_DISTINCT";
  /**
   * The per-column overrides of minimumIdentityCount. An output column without an override uses
   * minimumIdentityCount.
   */
  outputColumnThresholds?: OutputColumnThreshold[];
  /**
   * Specifies whether a query can aggregate a transformed column. This applies to the arguments of
   * both aggregate and window functions. Valid values are: COLUMNS_ONLY – A query can aggregate
   * only a direct column reference, such as SUM(amount), or a constant. Clean Rooms rejects a query
   * that transforms a column and then aggregates it, such as SUM(amount * 2) or SUM(ROUND(amount)).
   * ANY_EXPRESSION – A query can aggregate any expression. This includes arithmetic, such as
   * SUM(price * quantity); a cast, such as SUM(CAST(amount AS DECIMAL)); a nested function call,
   * such as SUM(COALESCE(amount, 0)); and a
   */
  allowedAggregateExpressionType: AllowedAggregateExpressionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationThresholdSchema: Schema<AggregationThreshold> = s.object<AggregationThreshold>(
  {
    identityColumns: s.array(s.string()),
    minimumIdentityCount: s.int(),
    type: s.defaulted(s.literal("COUNT_DISTINCT"), "COUNT_DISTINCT"),
    outputColumnThresholds: s.optional(s.array(s.lazy(() => outputColumnThresholdSchema))),
    allowedAggregateExpressionType: allowedAggregateExpressionTypeSchema,
  },
  { additionalProperties: s.json() },
);
