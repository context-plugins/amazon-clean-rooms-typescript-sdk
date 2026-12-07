import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsCleanRoomsServiceChangerequestsApiSchema,
  type StatusAwsCleanRoomsServiceChangerequestsApi,
} from "./status-aws-clean-rooms-service-changerequests-api.js";

export type ApprovalStatusDetails = {
  /**
   * The approval status of a member's vote on the change request. Valid values are PENDING (if they
   * haven't voted), APPROVED, or DENIED.
   */
  status: StatusAwsCleanRoomsServiceChangerequestsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approvalStatusDetailsSchema: Schema<ApprovalStatusDetails> = s.object<ApprovalStatusDetails>(
  {
    status: statusAwsCleanRoomsServiceChangerequestsApiSchema,
  },
  { additionalProperties: s.json() },
);
