import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobLogStatusSchema, type JobLogStatus } from "./job-log-status.js";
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
import {
  updateMembershipPaymentConfigurationSchema,
  type UpdateMembershipPaymentConfiguration,
} from "./update-membership-payment-configuration.js";

export type MembershipsRequestUpdateMembership = {
  /**
   * An indicator as to whether query logging has been enabled or disabled for the membership. When
   * ENABLED, Clean Rooms logs details about queries run within this collaboration and those logs
   * can be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
   */
  queryLogStatus?: QueryLogStatusAwsCleanRoomsServiceMembershipsApi;
  /**
   * An indicator as to whether job logging has been enabled or disabled for the collaboration. When
   * ENABLED, Clean Rooms logs details about jobs run within this collaboration and those logs can
   * be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
   */
  jobLogStatus?: JobLogStatus;
  defaultResultConfiguration?: MembershipProtectedQueryResultConfiguration;
  defaultJobResultConfiguration?: MembershipProtectedJobResultConfiguration;
  membershipPaymentConfiguration?: UpdateMembershipPaymentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsRequestUpdateMembershipSchema: Schema<MembershipsRequestUpdateMembership> =
  s.object<MembershipsRequestUpdateMembership>(
    {
      queryLogStatus: s.optional(s.lazy(() => queryLogStatusAwsCleanRoomsServiceMembershipsApiSchema)),
      jobLogStatus: s.optional(s.lazy(() => jobLogStatusSchema)),
      defaultResultConfiguration: s.optional(s.lazy(() => membershipProtectedQueryResultConfigurationSchema)),
      defaultJobResultConfiguration: s.optional(
        s.lazy(() => membershipProtectedJobResultConfigurationSchema),
      ),
      membershipPaymentConfiguration: s.optional(s.lazy(() => updateMembershipPaymentConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
