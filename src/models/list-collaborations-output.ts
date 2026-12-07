import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collaborationSummarySchema, type CollaborationSummary } from "./collaboration-summary.js";

export type ListCollaborationsOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** The list of collaborations. */
  collaborationList: CollaborationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCollaborationsOutputSchema: Schema<ListCollaborationsOutput> =
  s.object<ListCollaborationsOutput>(
    {
      nextToken: s.optional(s.string()),
      collaborationList: s.array(s.lazy(() => collaborationSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
