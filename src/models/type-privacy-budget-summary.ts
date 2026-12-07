import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of the privacy budget. */
export const TypePrivacyBudgetSummary = {
  DifferentialPrivacy: "DIFFERENTIAL_PRIVACY",
  AccessBudget: "ACCESS_BUDGET",
} as const;
export type TypePrivacyBudgetSummary =
  | (typeof TypePrivacyBudgetSummary)[keyof typeof TypePrivacyBudgetSummary]
  | (string & {});

export const typePrivacyBudgetSummarySchema: EnumSchema<TypePrivacyBudgetSummary> =
  s.enumOf<TypePrivacyBudgetSummary>(TypePrivacyBudgetSummary);
