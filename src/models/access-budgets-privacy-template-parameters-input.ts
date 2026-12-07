import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetParameterSchema, type BudgetParameter } from "./budget-parameter.js";

export type AccessBudgetsPrivacyTemplateParametersInput = {
  /**
   * An array of budget parameters that define the access budget configuration for the privacy
   * template.
   */
  budgetParameters: BudgetParameter[];
  /**
   * The Amazon Resource Name (ARN) of the resource associated with this privacy budget template.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessBudgetsPrivacyTemplateParametersInputSchema: Schema<AccessBudgetsPrivacyTemplateParametersInput> =
  s.object<AccessBudgetsPrivacyTemplateParametersInput>(
    {
      budgetParameters: s.array(s.lazy(() => budgetParameterSchema)),
      resourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
