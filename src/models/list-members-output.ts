import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberSummarySchema, type MemberSummary } from "./member-summary.js";

export type ListMembersOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** The list of members returned by the ListMembers operation. */
  memberSummaries: MemberSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMembersOutputSchema: Schema<ListMembersOutput> = s.object<ListMembersOutput>(
  {
    nextToken: s.optional(s.string()),
    memberSummaries: s.array(s.lazy(() => memberSummarySchema)),
  },
  { additionalProperties: s.json() },
);
