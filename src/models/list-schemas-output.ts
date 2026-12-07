import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaSummarySchema, type SchemaSummary } from "./schema-summary.js";

export type ListSchemasOutput = {
  /** The retrieved list of schemas. */
  schemaSummaries: SchemaSummary[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSchemasOutputSchema: Schema<ListSchemasOutput> = s.object<ListSchemasOutput>(
  {
    schemaSummaries: s.array(s.lazy(() => schemaSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
