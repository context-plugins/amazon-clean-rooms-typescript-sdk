import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAssociationSummarySchema,
  type ConfiguredTableAssociationSummary,
} from "./configured-table-association-summary.js";

export type ListConfiguredTableAssociationsOutput = {
  /** The retrieved list of configured table associations. */
  configuredTableAssociationSummaries: ConfiguredTableAssociationSummary[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfiguredTableAssociationsOutputSchema: Schema<ListConfiguredTableAssociationsOutput> =
  s.object<ListConfiguredTableAssociationsOutput>(
    {
      configuredTableAssociationSummaries: s.array(s.lazy(() => configuredTableAssociationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
