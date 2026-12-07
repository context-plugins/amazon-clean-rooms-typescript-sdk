import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableSummarySchema,
  type IntermediateTableSummary,
} from "./intermediate-table-summary.js";

export type ListIntermediateTablesOutput = {
  /** The list of intermediate table summaries. */
  intermediateTableSummaries: IntermediateTableSummary[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIntermediateTablesOutputSchema: Schema<ListIntermediateTablesOutput> =
  s.object<ListIntermediateTablesOutput>(
    {
      intermediateTableSummaries: s.array(s.lazy(() => intermediateTableSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
