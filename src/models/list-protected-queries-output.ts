import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedQuerySummarySchema, type ProtectedQuerySummary } from "./protected-query-summary.js";

export type ListProtectedQueriesOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** A list of protected queries. */
  protectedQueries: ProtectedQuerySummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProtectedQueriesOutputSchema: Schema<ListProtectedQueriesOutput> =
  s.object<ListProtectedQueriesOutput>(
    {
      nextToken: s.optional(s.string()),
      protectedQueries: s.array(s.lazy(() => protectedQuerySummarySchema)),
    },
    { additionalProperties: s.json() },
  );
