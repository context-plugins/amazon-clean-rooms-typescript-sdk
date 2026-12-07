import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The analytics engine. After July 16, 2025, the CLEAN_ROOMS_SQL parameter will no longer be
 * available.
 */
export const AnalyticsEngineVariantUiwegg = {
  Spark: "SPARK",
  CleanRoomsSql: "CLEAN_ROOMS_SQL",
} as const;
export type AnalyticsEngineVariantUiwegg =
  | (typeof AnalyticsEngineVariantUiwegg)[keyof typeof AnalyticsEngineVariantUiwegg]
  | (string & {});

export const analyticsEngineVariantUiweggSchema: EnumSchema<AnalyticsEngineVariantUiwegg> =
  s.enumOf<AnalyticsEngineVariantUiwegg>(AnalyticsEngineVariantUiwegg);
