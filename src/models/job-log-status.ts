import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indicator as to whether job logging has been enabled or disabled for the collaboration. When
 * ENABLED, Clean Rooms logs details about jobs run within this collaboration and those logs can be
 * viewed in Amazon CloudWatch Logs. The default value is DISABLED.
 */
export const JobLogStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type JobLogStatus = (typeof JobLogStatus)[keyof typeof JobLogStatus] | (string & {});

export const jobLogStatusSchema: EnumSchema<JobLogStatus> = s.enumOf<JobLogStatus>(JobLogStatus);
