import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedResultRegionSchema, type AllowedResultRegion } from "./allowed-result-region.js";
import { analyticsEngineSchema, type AnalyticsEngine } from "./analytics-engine.js";
import { autoApprovedChangeTypeSchema, type AutoApprovedChangeType } from "./auto-approved-change-type.js";
import { dataEncryptionMetadataSchema, type DataEncryptionMetadata } from "./data-encryption-metadata.js";
import { jobLogStatusSchema, type JobLogStatus } from "./job-log-status.js";
import { queryLogStatusSchema, type QueryLogStatus } from "./query-log-status.js";

export type Collaboration = {
  /** The unique ID for the collaboration. */
  id: string;
  /** The unique ARN for the collaboration. */
  arn: string;
  /**
   * A human-readable identifier provided by the collaboration owner. Display names are not unique.
   */
  name: string;
  /** A description of the collaboration provided by the collaboration owner. */
  description?: string;
  /**
   * The identifier used to reference members of the collaboration. Currently only supports Amazon
   * Web Services account ID.
   */
  creatorAccountId: string;
  /** A display name of the collaboration creator. */
  creatorDisplayName: string;
  /** The time when the collaboration was created. */
  createTime: string;
  /** The time the collaboration metadata was last updated. */
  updateTime: string;
  /** The status of a member in a collaboration. */
  memberStatus: string;
  /** The unique ID for your membership within the collaboration. */
  membershipId?: string;
  /** The unique ARN for your membership within the collaboration. */
  membershipArn?: string;
  dataEncryptionMetadata?: DataEncryptionMetadata;
  /**
   * An indicator as to whether query logging has been enabled or disabled for the collaboration.
   * When ENABLED, Clean Rooms logs details about queries run within this collaboration and those
   * logs can be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
   */
  queryLogStatus: QueryLogStatus;
  /**
   * An indicator as to whether job logging has been enabled or disabled for the collaboration. When
   * ENABLED, Clean Rooms logs details about jobs run within this collaboration and those logs can
   * be viewed in Amazon CloudWatch Logs. The default value is DISABLED.
   */
  jobLogStatus?: JobLogStatus;
  /**
   * The analytics engine for the collaboration. After July 16, 2025, the CLEAN_ROOMS_SQL parameter
   * will no longer be available.
   */
  analyticsEngine?: AnalyticsEngine;
  /** The types of change requests that are automatically approved for this collaboration. */
  autoApprovedChangeTypes?: AutoApprovedChangeType[];
  /**
   * The Amazon Web Services Regions where collaboration query results can be stored. Returns the
   * list of Region identifiers that were specified when the collaboration was created. This list is
   * used to enforce regional storage policies and compliance requirements.
   */
  allowedResultRegions?: AllowedResultRegion[];
  /**
   * An indicator as to whether metrics are enabled for the collaboration. When true, collaboration
   * members can opt in to Amazon CloudWatch metrics for their membership queries.
   */
  isMetricsEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationSchema: Schema<Collaboration> = s.object<Collaboration>(
  {
    id: s.string(),
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    creatorAccountId: s.string(),
    creatorDisplayName: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    memberStatus: s.string(),
    membershipId: s.optional(s.string()),
    membershipArn: s.optional(s.string()),
    dataEncryptionMetadata: s.optional(s.lazy(() => dataEncryptionMetadataSchema)),
    queryLogStatus: queryLogStatusSchema,
    jobLogStatus: s.optional(s.lazy(() => jobLogStatusSchema)),
    analyticsEngine: s.optional(s.lazy(() => analyticsEngineSchema)),
    autoApprovedChangeTypes: s.optional(s.array(s.lazy(() => autoApprovedChangeTypeSchema))),
    allowedResultRegions: s.optional(s.array(s.lazy(() => allowedResultRegionSchema))),
    isMetricsEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
