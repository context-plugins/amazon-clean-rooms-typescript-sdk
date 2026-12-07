import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedResultRegionSchema, type AllowedResultRegion } from "./allowed-result-region.js";
import {
  analyticsEngineVariantUiweggSchema,
  type AnalyticsEngineVariantUiwegg,
} from "./analytics-engine-variant-uiwegg.js";
import {
  autoApprovedChangeRequestTypeSchema,
  type AutoApprovedChangeRequestType,
} from "./auto-approved-change-request-type.js";
import { creatorMemberAbilitySchema, type CreatorMemberAbility } from "./creator-member-ability.js";
import { dataEncryptionMetadataSchema, type DataEncryptionMetadata } from "./data-encryption-metadata.js";
import {
  jobLogStatusCollaborationsRequestSchema,
  type JobLogStatusCollaborationsRequest,
} from "./job-log-status-collaborations-request.js";
import { memberSpecificationSchema, type MemberSpecification } from "./member-specification.js";
import { mlMemberAbilitiesSchema, type MlMemberAbilities } from "./ml-member-abilities.js";
import { paymentConfigurationSchema, type PaymentConfiguration } from "./payment-configuration.js";
import { queryLogStatusSchema, type QueryLogStatus } from "./query-log-status.js";

export type CollaborationsRequest = {
  /** A list of initial members, not including the creator. This list is immutable. */
  members: MemberSpecification[];
  /** The display name for a collaboration. */
  name: string;
  /** A description of the collaboration provided by the collaboration owner. */
  description?: string;
  /** The abilities granted to the collaboration creator. */
  creatorMemberAbilities: CreatorMemberAbility[];
  creatorMlMemberAbilities?: MlMemberAbilities;
  /** The display name of the collaboration creator. */
  creatorDisplayName: string;
  dataEncryptionMetadata?: DataEncryptionMetadata;
  /**
   * An indicator as to whether query logging has been enabled or disabled for the collaboration.
   * When ENABLED, Clean Rooms logs details about queries run within this collaboration and those
   * logs can be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
   */
  queryLogStatus: QueryLogStatus;
  /**
   * Specifies whether job logs are enabled for this collaboration. When ENABLED, Clean Rooms logs
   * details about jobs run within this collaboration; those logs can be viewed in Amazon CloudWatch
   * Logs. The default value is DISABLED.
   */
  jobLogStatus?: JobLogStatusCollaborationsRequest;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  creatorPaymentConfiguration?: PaymentConfiguration;
  /**
   * The analytics engine. After July 16, 2025, the CLEAN_ROOMS_SQL parameter will no longer be
   * available.
   */
  analyticsEngine?: AnalyticsEngineVariantUiwegg;
  /** The types of change requests that are automatically approved for this collaboration. */
  autoApprovedChangeRequestTypes?: AutoApprovedChangeRequestType[];
  /**
   * The Amazon Web Services Regions where collaboration query results can be stored. When
   * specified, results can only be written to these Regions. This parameter enables you to meet
   * your compliance and data governance requirements, and implement regional data governance
   * policies.
   */
  allowedResultRegions?: AllowedResultRegion[];
  /**
   * An indicator as to whether metrics have been enabled or disabled for the collaboration. When
   * true, collaboration members can opt in to Amazon CloudWatch metrics for their membership
   * queries. The default value is false.
   */
  isMetricsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationsRequestSchema: Schema<CollaborationsRequest> = s.object<CollaborationsRequest>(
  {
    members: s.array(s.lazy(() => memberSpecificationSchema)),
    name: s.string(),
    description: s.optional(s.string()),
    creatorMemberAbilities: s.array(s.lazy(() => creatorMemberAbilitySchema)),
    creatorMlMemberAbilities: s.optional(s.lazy(() => mlMemberAbilitiesSchema)),
    creatorDisplayName: s.string(),
    dataEncryptionMetadata: s.optional(s.lazy(() => dataEncryptionMetadataSchema)),
    queryLogStatus: queryLogStatusSchema,
    jobLogStatus: s.optional(s.lazy(() => jobLogStatusCollaborationsRequestSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    creatorPaymentConfiguration: s.optional(s.lazy(() => paymentConfigurationSchema)),
    analyticsEngine: s.optional(s.lazy(() => analyticsEngineVariantUiweggSchema)),
    autoApprovedChangeRequestTypes: s.optional(s.array(s.lazy(() => autoApprovedChangeRequestTypeSchema))),
    allowedResultRegions: s.optional(s.array(s.lazy(() => allowedResultRegionSchema))),
    isMetricsEnabled: s.optional(s.boolean()),
    _keysMap: {
      creatorMlMemberAbilities: "creatorMLMemberAbilities",
    },
  },
  { additionalProperties: s.json() },
);
