import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the change request. */
export const StatusCollaborationChangeRequestSummary = {
  Pending: "PENDING",
  Approved: "APPROVED",
  Cancelled: "CANCELLED",
  Denied: "DENIED",
  Committed: "COMMITTED",
} as const;
export type StatusCollaborationChangeRequestSummary =
  | (typeof StatusCollaborationChangeRequestSummary)[keyof typeof StatusCollaborationChangeRequestSummary]
  | (string & {});

export const statusCollaborationChangeRequestSummarySchema: EnumSchema<StatusCollaborationChangeRequestSummary> =
  s.enumOf<StatusCollaborationChangeRequestSummary>(StatusCollaborationChangeRequestSummary);
