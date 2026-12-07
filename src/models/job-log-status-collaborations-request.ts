import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether job logs are enabled for this collaboration. When ENABLED, Clean Rooms logs
 * details about jobs run within this collaboration; those logs can be viewed in Amazon CloudWatch
 * Logs. The default value is DISABLED.
 */
export const JobLogStatusCollaborationsRequest = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type JobLogStatusCollaborationsRequest =
  | (typeof JobLogStatusCollaborationsRequest)[keyof typeof JobLogStatusCollaborationsRequest]
  | (string & {});

export const jobLogStatusCollaborationsRequestSchema: EnumSchema<JobLogStatusCollaborationsRequest> =
  s.enumOf<JobLogStatusCollaborationsRequest>(JobLogStatusCollaborationsRequest);
