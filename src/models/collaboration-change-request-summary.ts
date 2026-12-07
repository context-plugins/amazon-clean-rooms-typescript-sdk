import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalStatusDetailsSchema, type ApprovalStatusDetails } from "./approval-status-details.js";
import { changeSchema, type Change } from "./change.js";
import {
  statusCollaborationChangeRequestSummarySchema,
  type StatusCollaborationChangeRequestSummary,
} from "./status-collaboration-change-request-summary.js";

export type CollaborationChangeRequestSummary = {
  /** The unique identifier for the change request. */
  id: string;
  /** The unique identifier for the collaboration. */
  collaborationId: string;
  /** The time when the change request was created. */
  createTime: string;
  /** The time when the change request was last updated. */
  updateTime: string;
  /** The current status of the change request. */
  status: StatusCollaborationChangeRequestSummary;
  /** Whether the change request was automatically approved. */
  isAutoApproved: boolean;
  /** Summary of the changes in this change request. */
  changes: Change[];
  /** Summary of approval statuses from all collaboration members for this change request. */
  approvals?: Record<string, ApprovalStatusDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationChangeRequestSummarySchema: Schema<CollaborationChangeRequestSummary> =
  s.object<CollaborationChangeRequestSummary>(
    {
      id: s.string(),
      collaborationId: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      status: statusCollaborationChangeRequestSummarySchema,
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
