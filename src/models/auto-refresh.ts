import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the budget automatically refreshes for each time period specified in
 * budgetType. Valid values are: ENABLED - The budget refreshes automatically at the start of each
 * period. DISABLED - The budget must be refreshed manually. NULL - The value is null when
 * budgetType is set to LIFETIME.
 */
export const AutoRefresh = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AutoRefresh = (typeof AutoRefresh)[keyof typeof AutoRefresh] | (string & {});

export const autoRefreshSchema: EnumSchema<AutoRefresh> = s.enumOf<AutoRefresh>(AutoRefresh);
