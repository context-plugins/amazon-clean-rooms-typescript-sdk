import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type CollaborationsChangeRequestsRequestUpdateCollaborationChangeRequest = {
  /**
   * The action to perform on the change request. Valid values include APPROVE (approve the change),
   * DENY (reject the change), CANCEL (cancel the request), and COMMIT (commit after the request is
   * approved). For change requests without automatic approval, a member in the collaboration can
   * manually APPROVE or DENY a change request. The collaboration owner can manually CANCEL or
   * COMMIT a change request.
   */
  action: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationsChangeRequestsRequestUpdateCollaborationChangeRequestSchema: Schema<CollaborationsChangeRequestsRequestUpdateCollaborationChangeRequest> =
  s.object<CollaborationsChangeRequestsRequestUpdateCollaborationChangeRequest>(
    {
      action: actionSchema,
    },
    { additionalProperties: s.json() },
  );
