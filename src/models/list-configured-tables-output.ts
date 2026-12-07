import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configuredTableSummarySchema, type ConfiguredTableSummary } from "./configured-table-summary.js";

export type ListConfiguredTablesOutput = {
  /** The configured tables listed by the request. */
  configuredTableSummaries: ConfiguredTableSummary[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfiguredTablesOutputSchema: Schema<ListConfiguredTablesOutput> =
  s.object<ListConfiguredTablesOutput>(
    {
      configuredTableSummaries: s.array(s.lazy(() => configuredTableSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
