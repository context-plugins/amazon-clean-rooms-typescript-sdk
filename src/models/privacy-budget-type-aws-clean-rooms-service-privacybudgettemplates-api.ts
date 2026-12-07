import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of privacy budget template. */
export const PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi = {
  DifferentialPrivacy: "DIFFERENTIAL_PRIVACY",
  AccessBudget: "ACCESS_BUDGET",
} as const;
export type PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi =
  | (typeof PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi)[keyof typeof PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi]
  | (string & {});

export const privacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApiSchema: EnumSchema<PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi> =
  s.enumOf<PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi>(
    PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi,
  );
