import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredAudienceModelAssociationSummarySchema,
  type ConfiguredAudienceModelAssociationSummary,
} from "./configured-audience-model-association-summary.js";

export type ListConfiguredAudienceModelAssociationsOutput = {
  /** Summaries of the configured audience model associations that you requested. */
  configuredAudienceModelAssociationSummaries: ConfiguredAudienceModelAssociationSummary[];
  /** The token value provided to access the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfiguredAudienceModelAssociationsOutputSchema: Schema<ListConfiguredAudienceModelAssociationsOutput> =
  s.object<ListConfiguredAudienceModelAssociationsOutput>(
    {
      configuredAudienceModelAssociationSummaries: s.array(
        s.lazy(() => configuredAudienceModelAssociationSummarySchema),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
