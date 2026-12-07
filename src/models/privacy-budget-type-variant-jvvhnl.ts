import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the privacy budget template. */
export const PrivacyBudgetTypeVariantJvvhnl = {
  DifferentialPrivacy: "DIFFERENTIAL_PRIVACY",
  AccessBudget: "ACCESS_BUDGET",
} as const;
export type PrivacyBudgetTypeVariantJvvhnl =
  | (typeof PrivacyBudgetTypeVariantJvvhnl)[keyof typeof PrivacyBudgetTypeVariantJvvhnl]
  | (string & {});

export const privacyBudgetTypeVariantJvvhnlSchema: EnumSchema<PrivacyBudgetTypeVariantJvvhnl> =
  s.enumOf<PrivacyBudgetTypeVariantJvvhnl>(PrivacyBudgetTypeVariantJvvhnl);
