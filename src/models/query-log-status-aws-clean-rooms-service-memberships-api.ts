import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An indicator as to whether query logging has been enabled or disabled for the membership. When
 * ENABLED, Clean Rooms logs details about queries run within this collaboration and those logs can
 * be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
 */
export const QueryLogStatusAwsCleanRoomsServiceMembershipsApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type QueryLogStatusAwsCleanRoomsServiceMembershipsApi =
  | (typeof QueryLogStatusAwsCleanRoomsServiceMembershipsApi)[keyof typeof QueryLogStatusAwsCleanRoomsServiceMembershipsApi]
  | (string & {});

export const queryLogStatusAwsCleanRoomsServiceMembershipsApiSchema: EnumSchema<QueryLogStatusAwsCleanRoomsServiceMembershipsApi> =
  s.enumOf<QueryLogStatusAwsCleanRoomsServiceMembershipsApi>(
    QueryLogStatusAwsCleanRoomsServiceMembershipsApi,
  );
