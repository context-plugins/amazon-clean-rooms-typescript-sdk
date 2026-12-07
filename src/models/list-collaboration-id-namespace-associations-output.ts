import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationIdNamespaceAssociationSummarySchema,
  type CollaborationIdNamespaceAssociationSummary,
} from "./collaboration-id-namespace-association-summary.js";

export type ListCollaborationIdNamespaceAssociationsOutput = {
  /** The token value provided to access the next page of results. */
  nextToken?: string;
  /** The summary information of the collaboration ID namespace associations that you requested. */
  collaborationIdNamespaceAssociationSummaries: CollaborationIdNamespaceAssociationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCollaborationIdNamespaceAssociationsOutputSchema: Schema<ListCollaborationIdNamespaceAssociationsOutput> =
  s.object<ListCollaborationIdNamespaceAssociationsOutput>(
    {
      nextToken: s.optional(s.string()),
      collaborationIdNamespaceAssociationSummaries: s.array(
        s.lazy(() => collaborationIdNamespaceAssociationSummarySchema),
      ),
    },
    { additionalProperties: s.json() },
  );
