import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the change request. Valid values are PENDING, APPROVED, DENIED, COMMITTED,
 * and CANCELLED.
 */
export const StatusCollaborationChangeRequest = {
  Pending: "PENDING",
  Approved: "APPROVED",
  Cancelled: "CANCELLED",
  Denied: "DENIED",
  Committed: "COMMITTED",
} as const;
export type StatusCollaborationChangeRequest =
  | (typeof StatusCollaborationChangeRequest)[keyof typeof StatusCollaborationChangeRequest]
  | (string & {});

export const statusCollaborationChangeRequestSchema: EnumSchema<StatusCollaborationChangeRequest> =
  s.enumOf<StatusCollaborationChangeRequest>(StatusCollaborationChangeRequest);
