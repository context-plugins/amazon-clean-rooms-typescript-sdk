import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of budget parameter being configured. */
export const TypeAwsCleanRoomsServicePrivacybudgettemplatesApi = {
  CalendarDay: "CALENDAR_DAY",
  CalendarMonth: "CALENDAR_MONTH",
  CalendarWeek: "CALENDAR_WEEK",
  Lifetime: "LIFETIME",
} as const;
export type TypeAwsCleanRoomsServicePrivacybudgettemplatesApi =
  | (typeof TypeAwsCleanRoomsServicePrivacybudgettemplatesApi)[keyof typeof TypeAwsCleanRoomsServicePrivacybudgettemplatesApi]
  | (string & {});

export const typeAwsCleanRoomsServicePrivacybudgettemplatesApiSchema: EnumSchema<TypeAwsCleanRoomsServicePrivacybudgettemplatesApi> =
  s.enumOf<TypeAwsCleanRoomsServicePrivacybudgettemplatesApi>(
    TypeAwsCleanRoomsServicePrivacybudgettemplatesApi,
  );
