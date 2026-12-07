import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How often the privacy budget refreshes. If you plan to regularly bring new data into the
 * collaboration, you can use CALENDAR_MONTH to automatically get a new privacy budget for the
 * collaboration every calendar month. Choosing this option allows arbitrary amounts of information
 * to be revealed about rows of the data when repeatedly queries across refreshes. Avoid choosing
 * this if the same rows will be repeatedly queried between privacy budget refreshes.
 */
export const AutoRefreshMembershipsPrivacybudgettemplatesRequest = {
  CalendarMonth: "CALENDAR_MONTH",
  None: "NONE",
} as const;
export type AutoRefreshMembershipsPrivacybudgettemplatesRequest =
  | (typeof AutoRefreshMembershipsPrivacybudgettemplatesRequest)[keyof typeof AutoRefreshMembershipsPrivacybudgettemplatesRequest]
  | (string & {});

export const autoRefreshMembershipsPrivacybudgettemplatesRequestSchema: EnumSchema<AutoRefreshMembershipsPrivacybudgettemplatesRequest> =
  s.enumOf<AutoRefreshMembershipsPrivacybudgettemplatesRequest>(
    AutoRefreshMembershipsPrivacybudgettemplatesRequest,
  );
