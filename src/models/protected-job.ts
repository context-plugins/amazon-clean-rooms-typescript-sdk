import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobComputeConfigurationSchema,
  type ProtectedJobComputeConfiguration,
} from "./protected-job-compute-configuration.js";
import { protectedJobErrorSchema, type ProtectedJobError } from "./protected-job-error.js";
import { protectedJobParametersSchema, type ProtectedJobParameters } from "./protected-job-parameters.js";
import {
  protectedJobResultConfigurationOutputSchema,
  type ProtectedJobResultConfigurationOutput,
} from "./protected-job-result-configuration-output.js";
import { protectedJobResultSchema, type ProtectedJobResult } from "./protected-job-result.js";
import { protectedJobStatisticsSchema, type ProtectedJobStatistics } from "./protected-job-statistics.js";
import {
  statusAwsCleanRoomsServiceProtectedjobsApiSchema,
  type StatusAwsCleanRoomsServiceProtectedjobsApi,
} from "./status-aws-clean-rooms-service-protectedjobs-api.js";

export type ProtectedJob = {
  /** The identifier for a protected job instance. */
  id: string;
  /** he identifier for the membership. */
  membershipId: string;
  /** The ARN of the membership. */
  membershipArn: string;
  /** The creation time of the protected job. */
  createTime: string;
  jobParameters?: ProtectedJobParameters;
  /** The status of the protected job. */
  status: StatusAwsCleanRoomsServiceProtectedjobsApi;
  resultConfiguration?: ProtectedJobResultConfigurationOutput;
  statistics?: ProtectedJobStatistics;
  result?: ProtectedJobResult;
  error?: ProtectedJobError;
  /** Exactly one member is set. */
  computeConfiguration?: ProtectedJobComputeConfiguration;
  /** The account ID of the member that pays for the job compute costs. */
  jobComputePayerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobSchema: Schema<ProtectedJob> = s.object<ProtectedJob>(
  {
    id: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    createTime: s.string(),
    jobParameters: s.optional(s.lazy(() => protectedJobParametersSchema)),
    status: statusAwsCleanRoomsServiceProtectedjobsApiSchema,
    resultConfiguration: s.optional(s.lazy(() => protectedJobResultConfigurationOutputSchema)),
    statistics: s.optional(s.lazy(() => protectedJobStatisticsSchema)),
    result: s.optional(s.lazy(() => protectedJobResultSchema)),
    error: s.optional(s.lazy(() => protectedJobErrorSchema)),
    computeConfiguration: s.optional(s.lazy(() => protectedJobComputeConfigurationSchema)),
    jobComputePayerAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
