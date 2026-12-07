import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idMappingTableSummarySchema, type IdMappingTableSummary } from "./id-mapping-table-summary.js";

export type ListIdMappingTablesOutput = {
  /** The summary information of the ID mapping tables that you requested. */
  idMappingTableSummaries: IdMappingTableSummary[];
  /** The token value provided to access the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdMappingTablesOutputSchema: Schema<ListIdMappingTablesOutput> =
  s.object<ListIdMappingTablesOutput>(
    {
      idMappingTableSummaries: s.array(s.lazy(() => idMappingTableSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
