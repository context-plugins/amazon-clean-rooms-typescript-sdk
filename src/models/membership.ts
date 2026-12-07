import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobLogStatusSchema, type JobLogStatus } from "./job-log-status.js";
import { memberAbilitySchema, type MemberAbility } from "./member-ability.js";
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
import { mlMemberAbilitiesSchema, type MlMemberAbilities } from "./ml-member-abilities.js";
import {
  queryLogStatusAwsCleanRoomsServiceMembershipsApiSchema,
  type QueryLogStatusAwsCleanRoomsServiceMembershipsApi,
} from "./query-log-status-aws-clean-rooms-service-memberships-api.js";

export type Membership = {
  /** The unique ID of the membership. */
  id: string;
  /** The unique ARN for the membership. */
  arn: string;
  /** The unique ARN for the membership's associated collaboration. */
  collaborationArn: string;
  /** The unique ID for the membership's collaboration. */
  collaborationId: string;
  /**
   * The identifier used to reference members of the collaboration. Currently only supports Amazon
   * Web Services account ID.
   */
  collaborationCreatorAccountId: string;
  /** The display name of the collaboration creator. */
  collaborationCreatorDisplayName: string;
  /** The name of the membership's collaboration. */
  collaborationName: string;
  /** The time when the membership was created. */
  createTime: string;
  /** The time the membership metadata was last updated. */
  updateTime: string;
  /** The status of the membership. */
  status: string;
  /** The abilities granted to the collaboration member. */
  memberAbilities: MemberAbility[];
  mlMemberAbilities?: MlMemberAbilities;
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
  defaultResultConfiguration?: MembershipProtectedQueryResultConfiguration;
  defaultJobResultConfiguration?: MembershipProtectedJobResultConfiguration;
  paymentConfiguration: MembershipPaymentConfiguration;
  /**
   * An indicator as to whether Amazon CloudWatch metrics are enabled for the membership. When true,
   * metrics about query execution are collected in Amazon CloudWatch.
   */
  isMetricsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipSchema: Schema<Membership> = s.object<Membership>(
  {
    id: s.string(),
    arn: s.string(),
    collaborationArn: s.string(),
    collaborationId: s.string(),
    collaborationCreatorAccountId: s.string(),
    collaborationCreatorDisplayName: s.string(),
    collaborationName: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    status: s.string(),
    memberAbilities: s.array(s.lazy(() => memberAbilitySchema)),
    mlMemberAbilities: s.optional(s.lazy(() => mlMemberAbilitiesSchema)),
    queryLogStatus: queryLogStatusAwsCleanRoomsServiceMembershipsApiSchema,
    jobLogStatus: s.optional(s.lazy(() => jobLogStatusSchema)),
    defaultResultConfiguration: s.optional(s.lazy(() => membershipProtectedQueryResultConfigurationSchema)),
    defaultJobResultConfiguration: s.optional(s.lazy(() => membershipProtectedJobResultConfigurationSchema)),
    paymentConfiguration: membershipPaymentConfigurationSchema,
    isMetricsEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
