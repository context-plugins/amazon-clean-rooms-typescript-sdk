import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationChangeRequestSummarySchema,
  type CollaborationChangeRequestSummary,
} from "./collaboration-change-request-summary.js";

export type ListCollaborationChangeRequestsOutput = {
  /** The list of collaboration change request summaries. */
  collaborationChangeRequestSummaries: CollaborationChangeRequestSummary[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCollaborationChangeRequestsOutputSchema: Schema<ListCollaborationChangeRequestsOutput> =
  s.object<ListCollaborationChangeRequestsOutput>(
    {
      collaborationChangeRequestSummaries: s.array(s.lazy(() => collaborationChangeRequestSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
