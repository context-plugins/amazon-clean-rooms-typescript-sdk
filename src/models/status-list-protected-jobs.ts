import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListProtectedJobs = {
  Submitted: "SUBMITTED",
  Started: "STARTED",
  Cancelled: "CANCELLED",
  Cancelling: "CANCELLING",
  Failed: "FAILED",
  Success: "SUCCESS",
} as const;
export type StatusListProtectedJobs =
  | (typeof StatusListProtectedJobs)[keyof typeof StatusListProtectedJobs]
  | (string & {});

export const statusListProtectedJobsSchema: EnumSchema<StatusListProtectedJobs> =
  s.enumOf<StatusListProtectedJobs>(StatusListProtectedJobs);
