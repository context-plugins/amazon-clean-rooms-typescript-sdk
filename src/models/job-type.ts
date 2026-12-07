import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The job type of the rule-based ID mapping job. Valid values include: INCREMENTAL: Processes only
 * new or changed data since the last job run. This is the default job type if the ID mapping
 * workflow was created in Entity Resolution with incrementalRunConfig specified. BATCH: Processes
 * all data from the input source, regardless of previous job runs. This is the default job type if
 * the ID mapping workflow was created in Entity Resolution but incrementalRunConfig wasn't
 * specified. DELETE_ONLY: Processes only deletion requests from BatchDeleteUniqueId, which is set
 * in Entity Resolution. For more inf
 */
export const JobType = {
  Batch: "BATCH",
  Incremental: "INCREMENTAL",
  DeleteOnly: "DELETE_ONLY",
} as const;
export type JobType = (typeof JobType)[keyof typeof JobType] | (string & {});

export const jobTypeSchema: EnumSchema<JobType> = s.enumOf<JobType>(JobType);
