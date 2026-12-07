import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action to perform on the change request. Valid values include APPROVE (approve the change),
 * DENY (reject the change), CANCEL (cancel the request), and COMMIT (commit after the request is
 * approved). For change requests without automatic approval, a member in the collaboration can
 * manually APPROVE or DENY a change request. The collaboration owner can manually CANCEL or COMMIT
 * a change request.
 */
export const Action = {
  Approve: "APPROVE",
  Deny: "DENY",
  Cancel: "CANCEL",
  Commit: "COMMIT",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
