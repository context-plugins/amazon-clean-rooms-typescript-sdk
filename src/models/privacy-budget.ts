import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessBudgetSchema, type AccessBudget } from "./access-budget.js";
import {
  differentialPrivacyPrivacyBudgetSchema,
  type DifferentialPrivacyPrivacyBudget,
} from "./differential-privacy-privacy-budget.js";

/** Exactly one member is set. */
export type PrivacyBudget = {
  differentialPrivacy?: DifferentialPrivacyPrivacyBudget;
  accessBudget?: AccessBudget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyBudgetSchema: Schema<PrivacyBudget> = s.object<PrivacyBudget>(
  {
    differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyPrivacyBudgetSchema)),
    accessBudget: s.optional(s.lazy(() => accessBudgetSchema)),
  },
  { additionalProperties: s.json() },
);
