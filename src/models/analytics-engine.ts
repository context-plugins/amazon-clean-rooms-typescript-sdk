import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The analytics engine for the collaboration. After July 16, 2025, the CLEAN_ROOMS_SQL parameter
 * will no longer be available.
 */
export const AnalyticsEngine = {
  Spark: "SPARK",
  CleanRoomsSql: "CLEAN_ROOMS_SQL",
} as const;
export type AnalyticsEngine = (typeof AnalyticsEngine)[keyof typeof AnalyticsEngine] | (string & {});

export const analyticsEngineSchema: EnumSchema<AnalyticsEngine> = s.enumOf<AnalyticsEngine>(AnalyticsEngine);
