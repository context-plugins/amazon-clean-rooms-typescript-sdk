import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregationConstraint = {
  /**
   * Column in aggregation constraint for which there must be a minimum number of distinct values in
   * an output row for it to be in the query output.
   */
  columnName: string;
  /**
   * The minimum number of distinct values that an output row must be an aggregation of. Minimum
   * threshold of distinct values for a specified column that must exist in an output row for it to
   * be in the query output.
   */
  minimum: number;
  /**
   * The type of aggregation the constraint allows. The only valid value is currently
   * `COUNT_DISTINCT`.
   */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationConstraintSchema: Schema<AggregationConstraint> = s.object<AggregationConstraint>(
  {
    columnName: s.string(),
    minimum: s.int(),
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
