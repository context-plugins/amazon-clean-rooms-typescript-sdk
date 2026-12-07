import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComparisonControls = {
  /**
   * The columns that a query can compare to literal values, for example, in a WHERE clause. Clean
   * Rooms rejects a query that compares any other column to a literal value. Specify an empty list
   * to block literal comparison on every column. You can't specify a column that you also use as an
   * identity column in an aggregation threshold.
   */
  allowedLiteralComparisonColumns: string[];
  /**
   * The columns that a query can compare to another column, for example, in a join, a WHERE clause,
   * a GROUP BY clause, or a window function. Clean Rooms rejects a query that uses any other column
   * in a column-to-column comparison. Specify an empty list to block column-to-column comparison on
   * every column.
   */
  allowedColumnComparisonColumns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const comparisonControlsSchema: Schema<ComparisonControls> = s.object<ComparisonControls>(
  {
    allowedLiteralComparisonColumns: s.array(s.string()),
    allowedColumnComparisonColumns: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
