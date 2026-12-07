import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { membershipSummarySchema, type MembershipSummary } from "./membership-summary.js";

export type ListMembershipsOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** The list of memberships returned from the ListMemberships operation. */
  membershipSummaries: MembershipSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMembershipsOutputSchema: Schema<ListMembershipsOutput> = s.object<ListMembershipsOutput>(
  {
    nextToken: s.optional(s.string()),
    membershipSummaries: s.array(s.lazy(() => membershipSummarySchema)),
  },
  { additionalProperties: s.json() },
);
