import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListCollaborationChangeRequests = {
  Pending: "PENDING",
  Approved: "APPROVED",
  Cancelled: "CANCELLED",
  Denied: "DENIED",
  Committed: "COMMITTED",
} as const;
export type StatusListCollaborationChangeRequests =
  | (typeof StatusListCollaborationChangeRequests)[keyof typeof StatusListCollaborationChangeRequests]
  | (string & {});

export const statusListCollaborationChangeRequestsSchema: EnumSchema<StatusListCollaborationChangeRequests> =
  s.enumOf<StatusListCollaborationChangeRequests>(StatusListCollaborationChangeRequests);
