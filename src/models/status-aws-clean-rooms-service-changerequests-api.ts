import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The approval status of a member's vote on the change request. Valid values are PENDING (if they
 * haven't voted), APPROVED, or DENIED.
 */
export const StatusAwsCleanRoomsServiceChangerequestsApi = {
  Approved: "APPROVED",
  Denied: "DENIED",
  Pending: "PENDING",
} as const;
export type StatusAwsCleanRoomsServiceChangerequestsApi =
  | (typeof StatusAwsCleanRoomsServiceChangerequestsApi)[keyof typeof StatusAwsCleanRoomsServiceChangerequestsApi]
  | (string & {});

export const statusAwsCleanRoomsServiceChangerequestsApiSchema: EnumSchema<StatusAwsCleanRoomsServiceChangerequestsApi> =
  s.enumOf<StatusAwsCleanRoomsServiceChangerequestsApi>(StatusAwsCleanRoomsServiceChangerequestsApi);
