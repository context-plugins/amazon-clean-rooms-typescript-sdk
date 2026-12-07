import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the protected job. */
export const StatusAwsCleanRoomsServiceProtectedjobsApi = {
  Submitted: "SUBMITTED",
  Started: "STARTED",
  Cancelled: "CANCELLED",
  Cancelling: "CANCELLING",
  Failed: "FAILED",
  Success: "SUCCESS",
} as const;
export type StatusAwsCleanRoomsServiceProtectedjobsApi =
  | (typeof StatusAwsCleanRoomsServiceProtectedjobsApi)[keyof typeof StatusAwsCleanRoomsServiceProtectedjobsApi]
  | (string & {});

export const statusAwsCleanRoomsServiceProtectedjobsApiSchema: EnumSchema<StatusAwsCleanRoomsServiceProtectedjobsApi> =
  s.enumOf<StatusAwsCleanRoomsServiceProtectedjobsApi>(StatusAwsCleanRoomsServiceProtectedjobsApi);
