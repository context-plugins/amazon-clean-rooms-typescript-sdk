import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTypeSchema, type JobType } from "./job-type.js";

export type MembershipsIdmappingtablesPopulateRequest = {
  /**
   * The job type of the rule-based ID mapping job. Valid values include: INCREMENTAL: Processes
   * only new or changed data since the last job run. This is the default job type if the ID mapping
   * workflow was created in Entity Resolution with incrementalRunConfig specified. BATCH: Processes
   * all data from the input source, regardless of previous job runs. This is the default job type
   * if the ID mapping workflow was created in Entity Resolution but incrementalRunConfig wasn't
   * specified. DELETE_ONLY: Processes only deletion requests from BatchDeleteUniqueId, which is set
   * in Entity Resolution. For more inf
   */
  jobType?: JobType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIdmappingtablesPopulateRequestSchema: Schema<MembershipsIdmappingtablesPopulateRequest> =
  s.object<MembershipsIdmappingtablesPopulateRequest>(
    {
      jobType: s.optional(s.lazy(() => jobTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
