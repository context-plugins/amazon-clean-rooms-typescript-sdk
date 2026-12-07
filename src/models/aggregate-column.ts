import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AggregateColumn = {
  /** Column names in configured table of aggregate columns. */
  columnNames: string[];
  /** Aggregation function that can be applied to aggregate column in query. */
  function: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregateColumnSchema: Schema<AggregateColumn> = s.object<AggregateColumn>(
  {
    columnNames: s.array(s.string()),
    function: s.string(),
  },
  { additionalProperties: s.json() },
);
