import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationConfiguredAudienceModelAssociationSummarySchema,
  type CollaborationConfiguredAudienceModelAssociationSummary,
} from "./collaboration-configured-audience-model-association-summary.js";

export type ListCollaborationConfiguredAudienceModelAssociationsOutput = {
  /** The metadata of the configured audience model association within a collaboration. */
  collaborationConfiguredAudienceModelAssociationSummaries: CollaborationConfiguredAudienceModelAssociationSummary[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCollaborationConfiguredAudienceModelAssociationsOutputSchema: Schema<ListCollaborationConfiguredAudienceModelAssociationsOutput> =
  s.object<ListCollaborationConfiguredAudienceModelAssociationsOutput>(
    {
      collaborationConfiguredAudienceModelAssociationSummaries: s.array(
        s.lazy(() => collaborationConfiguredAudienceModelAssociationSummarySchema),
      ),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
