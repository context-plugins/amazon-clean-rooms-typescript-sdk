import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analyticsEngineVariantUiweggSchema,
  type AnalyticsEngineVariantUiwegg,
} from "./analytics-engine-variant-uiwegg.js";

export type CollaborationSummary = {
  /** The identifier for the collaboration. */
  id: string;
  /** The ARN of the collaboration. */
  arn: string;
  /**
   * A human-readable identifier provided by the collaboration owner. Display names are not unique.
   */
  name: string;
  /**
   * The identifier used to reference members of the collaboration. Currently only supports Amazon
   * Web Services account ID.
   */
  creatorAccountId: string;
  /** The display name of the collaboration creator. */
  creatorDisplayName: string;
  /** The time when the collaboration was created. */
  createTime: string;
  /** The time the collaboration metadata was last updated. */
  updateTime: string;
  /** The status of a member in a collaboration. */
  memberStatus: string;
  /** The identifier of a member in a collaboration. */
  membershipId?: string;
  /** The ARN of a member in a collaboration. */
  membershipArn?: string;
  /**
   * The analytics engine. After July 16, 2025, the CLEAN_ROOMS_SQL parameter will no longer be
   * available.
   */
  analyticsEngine?: AnalyticsEngineVariantUiwegg;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationSummarySchema: Schema<CollaborationSummary> = s.object<CollaborationSummary>(
  {
    id: s.string(),
    arn: s.string(),
    name: s.string(),
    creatorAccountId: s.string(),
    creatorDisplayName: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    memberStatus: s.string(),
    membershipId: s.optional(s.string()),
    membershipArn: s.optional(s.string()),
    analyticsEngine: s.optional(s.lazy(() => analyticsEngineVariantUiweggSchema)),
  },
  { additionalProperties: s.json() },
);
