import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalStatusDetailsSchema, type ApprovalStatusDetails } from "./approval-status-details.js";
import { changeSchema, type Change } from "./change.js";
import {
  statusCollaborationChangeRequestSchema,
  type StatusCollaborationChangeRequest,
} from "./status-collaboration-change-request.js";

export type CollaborationChangeRequest = {
  /** The unique identifier for the change request. */
  id: string;
  /** The unique identifier for the collaboration being modified. */
  collaborationId: string;
  /** The time when the change request was created. */
  createTime: string;
  /** The time when the change request was last updated. */
  updateTime: string;
  /**
   * The current status of the change request. Valid values are PENDING, APPROVED, DENIED,
   * COMMITTED, and CANCELLED.
   */
  status: StatusCollaborationChangeRequest;
  /**
   * Whether the change request was automatically approved based on the collaboration's
   * auto-approval settings.
   */
  isAutoApproved: boolean;
  /** The list of changes specified in this change request. */
  changes: Change[];
  /**
   * A list of approval details from collaboration members, including approval status and
   * multi-party approval workflow information.
   */
  approvals?: Record<string, ApprovalStatusDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationChangeRequestSchema: Schema<CollaborationChangeRequest> =
  s.object<CollaborationChangeRequest>(
    {
      id: s.string(),
      collaborationId: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      status: statusCollaborationChangeRequestSchema,
      isAutoApproved: s.boolean(),
      changes: s.array(s.lazy(() => changeSchema)),
      approvals: s.optional(
        s.record(
          s.string(),
          s.lazy(() => approvalStatusDetailsSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
