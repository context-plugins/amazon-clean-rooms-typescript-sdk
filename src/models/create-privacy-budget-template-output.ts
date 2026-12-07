import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privacyBudgetTemplateSchema, type PrivacyBudgetTemplate } from "./privacy-budget-template.js";

export type CreatePrivacyBudgetTemplateOutput = {
  privacyBudgetTemplate: PrivacyBudgetTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPrivacyBudgetTemplateOutputSchema: Schema<CreatePrivacyBudgetTemplateOutput> =
  s.object<CreatePrivacyBudgetTemplateOutput>(
    {
      privacyBudgetTemplate: privacyBudgetTemplateSchema,
    },
    { additionalProperties: s.json() },
  );
