import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether this individual budget parameter automatically refreshes when the budget period resets.
 */
export const AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi =
  | (typeof AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi)[keyof typeof AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi]
  | (string & {});

export const autoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApiSchema: EnumSchema<AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi> =
  s.enumOf<AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi>(
    AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi,
  );
