import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessBudgetsPrivacyTemplateUpdateParametersSchema,
  type AccessBudgetsPrivacyTemplateUpdateParameters,
} from "./access-budgets-privacy-template-update-parameters.js";
import {
  differentialPrivacyTemplateUpdateParametersSchema,
  type DifferentialPrivacyTemplateUpdateParameters,
} from "./differential-privacy-template-update-parameters.js";

/** Exactly one member is set. */
export type PrivacyBudgetTemplateUpdateParameters = {
  differentialPrivacy?: DifferentialPrivacyTemplateUpdateParameters;
  accessBudget?: AccessBudgetsPrivacyTemplateUpdateParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyBudgetTemplateUpdateParametersSchema: Schema<PrivacyBudgetTemplateUpdateParameters> =
  s.object<PrivacyBudgetTemplateUpdateParameters>(
    {
      differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyTemplateUpdateParametersSchema)),
      accessBudget: s.optional(s.lazy(() => accessBudgetsPrivacyTemplateUpdateParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
