import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analyticsEngineVariantUiweggSchema,
  type AnalyticsEngineVariantUiwegg,
} from "./analytics-engine-variant-uiwegg.js";

export type CollaborationsRequestUpdateCollaboration = {
  /**
   * A human-readable identifier provided by the collaboration owner. Display names are not unique.
   */
  name?: string;
  /** A description of the collaboration. */
  description?: string;
  /**
   * The analytics engine. After July 16, 2025, the CLEAN_ROOMS_SQL parameter will no longer be
   * available.
   */
  analyticsEngine?: AnalyticsEngineVariantUiwegg;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationsRequestUpdateCollaborationSchema: Schema<CollaborationsRequestUpdateCollaboration> =
  s.object<CollaborationsRequestUpdateCollaboration>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      analyticsEngine: s.optional(s.lazy(() => analyticsEngineVariantUiweggSchema)),
    },
    { additionalProperties: s.json() },
  );
