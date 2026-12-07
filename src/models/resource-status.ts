import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the child resource. */
export const ResourceStatus = {
  Created: "CREATED",
  PopulateStarted: "POPULATE_STARTED",
  PopulateSuccess: "POPULATE_SUCCESS",
  PopulateFailed: "POPULATE_FAILED",
  DisallowedByDataProvider: "DISALLOWED_BY_DATA_PROVIDER",
  BaseTableRemoved: "BASE_TABLE_REMOVED",
  RetentionPeriodExpired: "RETENTION_PERIOD_EXPIRED",
} as const;
export type ResourceStatus = (typeof ResourceStatus)[keyof typeof ResourceStatus] | (string & {});

export const resourceStatusSchema: EnumSchema<ResourceStatus> = s.enumOf<ResourceStatus>(ResourceStatus);
