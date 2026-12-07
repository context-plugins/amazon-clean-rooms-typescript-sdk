import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessBudgetsPrivacyTemplateParametersInputSchema,
  type AccessBudgetsPrivacyTemplateParametersInput,
} from "./access-budgets-privacy-template-parameters-input.js";
import {
  differentialPrivacyTemplateParametersInputSchema,
  type DifferentialPrivacyTemplateParametersInput,
} from "./differential-privacy-template-parameters-input.js";

/** Exactly one member is set. */
export type PrivacyBudgetTemplateParametersInput = {
  differentialPrivacy?: DifferentialPrivacyTemplateParametersInput;
  accessBudget?: AccessBudgetsPrivacyTemplateParametersInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyBudgetTemplateParametersInputSchema: Schema<PrivacyBudgetTemplateParametersInput> =
  s.object<PrivacyBudgetTemplateParametersInput>(
    {
      differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyTemplateParametersInputSchema)),
      accessBudget: s.optional(s.lazy(() => accessBudgetsPrivacyTemplateParametersInputSchema)),
    },
    { additionalProperties: s.json() },
  );
