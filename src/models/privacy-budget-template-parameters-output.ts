import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessBudgetsPrivacyTemplateParametersOutputSchema,
  type AccessBudgetsPrivacyTemplateParametersOutput,
} from "./access-budgets-privacy-template-parameters-output.js";
import {
  differentialPrivacyTemplateParametersOutputSchema,
  type DifferentialPrivacyTemplateParametersOutput,
} from "./differential-privacy-template-parameters-output.js";

/** Exactly one member is set. */
export type PrivacyBudgetTemplateParametersOutput = {
  differentialPrivacy?: DifferentialPrivacyTemplateParametersOutput;
  accessBudget?: AccessBudgetsPrivacyTemplateParametersOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyBudgetTemplateParametersOutputSchema: Schema<PrivacyBudgetTemplateParametersOutput> =
  s.object<PrivacyBudgetTemplateParametersOutput>(
    {
      differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyTemplateParametersOutputSchema)),
      accessBudget: s.optional(s.lazy(() => accessBudgetsPrivacyTemplateParametersOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
