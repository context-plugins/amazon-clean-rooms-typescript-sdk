import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApiSchema,
  type AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi,
} from "./auto-refresh-aws-clean-rooms-service-privacybudgettemplates-api.js";
import {
  typeAwsCleanRoomsServicePrivacybudgettemplatesApiSchema,
  type TypeAwsCleanRoomsServicePrivacybudgettemplatesApi,
} from "./type-aws-clean-rooms-service-privacybudgettemplates-api.js";

export type BudgetParameter = {
  /** The type of budget parameter being configured. */
  type: TypeAwsCleanRoomsServicePrivacybudgettemplatesApi;
  /** The budget allocation amount for this specific parameter. */
  budget: number;
  /**
   * Whether this individual budget parameter automatically refreshes when the budget period resets.
   */
  autoRefresh?: AutoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetParameterSchema: Schema<BudgetParameter> = s.object<BudgetParameter>(
  {
    type: typeAwsCleanRoomsServicePrivacybudgettemplatesApiSchema,
    budget: s.int(),
    autoRefresh: s.optional(s.lazy(() => autoRefreshAwsCleanRoomsServicePrivacybudgettemplatesApiSchema)),
  },
  { additionalProperties: s.json() },
);
