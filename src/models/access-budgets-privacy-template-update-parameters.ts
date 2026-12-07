import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetParameterSchema, type BudgetParameter } from "./budget-parameter.js";

export type AccessBudgetsPrivacyTemplateUpdateParameters = {
  /** Updated array of budget parameters for the access budget configuration. */
  budgetParameters: BudgetParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessBudgetsPrivacyTemplateUpdateParametersSchema: Schema<AccessBudgetsPrivacyTemplateUpdateParameters> =
  s.object<AccessBudgetsPrivacyTemplateUpdateParameters>(
    {
      budgetParameters: s.array(s.lazy(() => budgetParameterSchema)),
    },
    { additionalProperties: s.json() },
  );
