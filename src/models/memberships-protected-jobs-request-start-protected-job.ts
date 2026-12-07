import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobComputeConfigurationSchema,
  type ProtectedJobComputeConfiguration,
} from "./protected-job-compute-configuration.js";
import { protectedJobParametersSchema, type ProtectedJobParameters } from "./protected-job-parameters.js";
import {
  protectedJobResultConfigurationInputSchema,
  type ProtectedJobResultConfigurationInput,
} from "./protected-job-result-configuration-input.js";

export type MembershipsProtectedJobsRequestStartProtectedJob = {
  /** The type of protected job to start. @default "PYSPARK" */
  type?: "PYSPARK";
  jobParameters: ProtectedJobParameters;
  resultConfiguration?: ProtectedJobResultConfigurationInput;
  /** Exactly one member is set. */
  computeConfiguration?: ProtectedJobComputeConfiguration;
  /** The account ID of the member that pays for the job compute costs. */
  jobComputePayerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsProtectedJobsRequestStartProtectedJobSchema: Schema<MembershipsProtectedJobsRequestStartProtectedJob> =
  s.object<MembershipsProtectedJobsRequestStartProtectedJob>(
    {
      type: s.defaulted(s.literal("PYSPARK"), "PYSPARK"),
      jobParameters: protectedJobParametersSchema,
      resultConfiguration: s.optional(s.lazy(() => protectedJobResultConfigurationInputSchema)),
      computeConfiguration: s.optional(s.lazy(() => protectedJobComputeConfigurationSchema)),
      jobComputePayerAccountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
