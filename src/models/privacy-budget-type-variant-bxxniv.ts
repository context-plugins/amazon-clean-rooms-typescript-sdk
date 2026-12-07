import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the type of the privacy budget template. */
export const PrivacyBudgetTypeVariantBxxniv = {
  DifferentialPrivacy: "DIFFERENTIAL_PRIVACY",
  AccessBudget: "ACCESS_BUDGET",
} as const;
export type PrivacyBudgetTypeVariantBxxniv =
  | (typeof PrivacyBudgetTypeVariantBxxniv)[keyof typeof PrivacyBudgetTypeVariantBxxniv]
  | (string & {});

export const privacyBudgetTypeVariantBxxnivSchema: EnumSchema<PrivacyBudgetTypeVariantBxxniv> =
  s.enumOf<PrivacyBudgetTypeVariantBxxniv>(PrivacyBudgetTypeVariantBxxniv);
