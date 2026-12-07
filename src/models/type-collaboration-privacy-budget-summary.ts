import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of privacy budget template. */
export const TypeCollaborationPrivacyBudgetSummary = {
  DifferentialPrivacy: "DIFFERENTIAL_PRIVACY",
  AccessBudget: "ACCESS_BUDGET",
} as const;
export type TypeCollaborationPrivacyBudgetSummary =
  | (typeof TypeCollaborationPrivacyBudgetSummary)[keyof typeof TypeCollaborationPrivacyBudgetSummary]
  | (string & {});

export const typeCollaborationPrivacyBudgetSummarySchema: EnumSchema<TypeCollaborationPrivacyBudgetSummary> =
  s.enumOf<TypeCollaborationPrivacyBudgetSummary>(TypeCollaborationPrivacyBudgetSummary);
