import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsProtectedJobsRequest = {
  /**
   * The target status of a protected job. Used to update the execution status of a currently
   * running job.
   *
   * @default "CANCELLED"
   */
  targetStatus?: "CANCELLED";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsProtectedJobsRequestSchema: Schema<MembershipsProtectedJobsRequest> =
  s.object<MembershipsProtectedJobsRequest>(
    {
      targetStatus: s.defaulted(s.literal("CANCELLED"), "CANCELLED"),
    },
    { additionalProperties: s.json() },
  );
