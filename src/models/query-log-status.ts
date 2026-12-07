import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indicator as to whether query logging has been enabled or disabled for the collaboration. When
 * ENABLED, Clean Rooms logs details about queries run within this collaboration and those logs can
 * be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
 */
export const QueryLogStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type QueryLogStatus = (typeof QueryLogStatus)[keyof typeof QueryLogStatus] | (string & {});

export const queryLogStatusSchema: EnumSchema<QueryLogStatus> = s.enumOf<QueryLogStatus>(QueryLogStatus);
