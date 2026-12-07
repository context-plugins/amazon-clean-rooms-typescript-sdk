import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PrivacyBudgetType = {
  DifferentialPrivacy: "DIFFERENTIAL_PRIVACY",
  AccessBudget: "ACCESS_BUDGET",
} as const;
export type PrivacyBudgetType = (typeof PrivacyBudgetType)[keyof typeof PrivacyBudgetType] | (string & {});

export const privacyBudgetTypeSchema: EnumSchema<PrivacyBudgetType> =
  s.enumOf<PrivacyBudgetType>(PrivacyBudgetType);
