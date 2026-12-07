import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobReceiverConfigurationSchema,
  type ProtectedJobReceiverConfiguration,
} from "./protected-job-receiver-configuration.js";
import {
  statusAwsCleanRoomsServiceProtectedjobsApiSchema,
  type StatusAwsCleanRoomsServiceProtectedjobsApi,
} from "./status-aws-clean-rooms-service-protectedjobs-api.js";

export type ProtectedJobSummary = {
  /** The ID of the protected job. */
  id: string;
  /** The unique ID for the membership that initiated the protected job. */
  membershipId: string;
  /** The unique ARN for the membership that initiated the protected job. */
  membershipArn: string;
  /** The time the protected job was created. */
  createTime: string;
  /** The status of the protected job. */
  status: StatusAwsCleanRoomsServiceProtectedjobsApi;
  /** The receiver configurations for the protected job. */
  receiverConfigurations: ProtectedJobReceiverConfiguration[];
  /** The account ID of the member that pays for the job compute costs. */
  jobComputePayerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobSummarySchema: Schema<ProtectedJobSummary> = s.object<ProtectedJobSummary>(
  {
    id: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    createTime: s.string(),
    status: statusAwsCleanRoomsServiceProtectedjobsApiSchema,
    receiverConfigurations: s.array(s.lazy(() => protectedJobReceiverConfigurationSchema)),
    jobComputePayerAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
