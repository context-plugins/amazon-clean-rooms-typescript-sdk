import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the intermediate table. */
export const StatusAwsCleanRoomsServiceIntermediatetablesApi = {
  Created: "CREATED",
  PopulateStarted: "POPULATE_STARTED",
  PopulateSuccess: "POPULATE_SUCCESS",
  PopulateFailed: "POPULATE_FAILED",
  DisallowedByDataProvider: "DISALLOWED_BY_DATA_PROVIDER",
  BaseTableRemoved: "BASE_TABLE_REMOVED",
  RetentionPeriodExpired: "RETENTION_PERIOD_EXPIRED",
} as const;
export type StatusAwsCleanRoomsServiceIntermediatetablesApi =
  | (typeof StatusAwsCleanRoomsServiceIntermediatetablesApi)[keyof typeof StatusAwsCleanRoomsServiceIntermediatetablesApi]
  | (string & {});

export const statusAwsCleanRoomsServiceIntermediatetablesApiSchema: EnumSchema<StatusAwsCleanRoomsServiceIntermediatetablesApi> =
  s.enumOf<StatusAwsCleanRoomsServiceIntermediatetablesApi>(StatusAwsCleanRoomsServiceIntermediatetablesApi);
