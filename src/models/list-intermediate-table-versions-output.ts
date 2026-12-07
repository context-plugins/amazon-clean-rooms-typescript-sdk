import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableVersionSummarySchema,
  type IntermediateTableVersionSummary,
} from "./intermediate-table-version-summary.js";

export type ListIntermediateTableVersionsOutput = {
  /** The list of intermediate table version summaries. */
  intermediateTableVersionSummaries: IntermediateTableVersionSummary[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIntermediateTableVersionsOutputSchema: Schema<ListIntermediateTableVersionsOutput> =
  s.object<ListIntermediateTableVersionsOutput>(
    {
      intermediateTableVersionSummaries: s.array(s.lazy(() => intermediateTableVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
