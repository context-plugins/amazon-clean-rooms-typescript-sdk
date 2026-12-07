import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privacyBudgetTemplateSchema, type PrivacyBudgetTemplate } from "./privacy-budget-template.js";

export type GetPrivacyBudgetTemplateOutput = {
  privacyBudgetTemplate: PrivacyBudgetTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPrivacyBudgetTemplateOutputSchema: Schema<GetPrivacyBudgetTemplateOutput> =
  s.object<GetPrivacyBudgetTemplateOutput>(
    {
      privacyBudgetTemplate: privacyBudgetTemplateSchema,
    },
    { additionalProperties: s.json() },
  );
