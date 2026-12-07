import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobLogStatusSchema, type JobLogStatus } from "./job-log-status.js";
import {
  membershipPaymentConfigurationSchema,
  type MembershipPaymentConfiguration,
} from "./membership-payment-configuration.js";
import {
  membershipProtectedJobResultConfigurationSchema,
  type MembershipProtectedJobResultConfiguration,
} from "./membership-protected-job-result-configuration.js";
import {
  membershipProtectedQueryResultConfigurationSchema,
  type MembershipProtectedQueryResultConfiguration,
} from "./membership-protected-query-result-configuration.js";
import {
  queryLogStatusAwsCleanRoomsServiceMembershipsApiSchema,
  type QueryLogStatusAwsCleanRoomsServiceMembershipsApi,
} from "./query-log-status-aws-clean-rooms-service-memberships-api.js";

export type MembershipsRequest = {
  /** The unique ID for the associated collaboration. */
  collaborationIdentifier: string;
  /**
   * An indicator as to whether query logging has been enabled or disabled for the membership. When
   * ENABLED, Clean Rooms logs details about queries run within this collaboration and those logs
   * can be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
   */
  queryLogStatus: QueryLogStatusAwsCleanRoomsServiceMembershipsApi;
  /**
   * An indicator as to whether job logging has been enabled or disabled for the collaboration. When
   * ENABLED, Clean Rooms logs details about jobs run within this collaboration and those logs can
   * be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
   */
  jobLogStatus?: JobLogStatus;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  defaultResultConfiguration?: MembershipProtectedQueryResultConfiguration;
  defaultJobResultConfiguration?: MembershipProtectedJobResultConfiguration;
  paymentConfiguration?: MembershipPaymentConfiguration;
  /**
   * An indicator as to whether Amazon CloudWatch metrics have been enabled or disabled for the
   * membership. Amazon CloudWatch metrics are only available when the collaboration has metrics
   * enabled. This option can be set by collaboration members who have the ability to run queries
   * (analysis runners) or by members who are configured as payers. When true, metrics about query
   * execution are collected in Amazon CloudWatch. The default value is false.
   */
  isMetricsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsRequestSchema: Schema<MembershipsRequest> = s.object<MembershipsRequest>(
  {
    collaborationIdentifier: s.string(),
    queryLogStatus: queryLogStatusAwsCleanRoomsServiceMembershipsApiSchema,
    jobLogStatus: s.optional(s.lazy(() => jobLogStatusSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    defaultResultConfiguration: s.optional(s.lazy(() => membershipProtectedQueryResultConfigurationSchema)),
    defaultJobResultConfiguration: s.optional(s.lazy(() => membershipProtectedJobResultConfigurationSchema)),
    paymentConfiguration: s.optional(s.lazy(() => membershipPaymentConfigurationSchema)),
    isMetricsEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
