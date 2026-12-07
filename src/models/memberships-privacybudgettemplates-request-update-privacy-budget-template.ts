import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privacyBudgetTemplateUpdateParametersSchema,
  type PrivacyBudgetTemplateUpdateParameters,
} from "./privacy-budget-template-update-parameters.js";
import {
  privacyBudgetTypeVariantBxxnivSchema,
  type PrivacyBudgetTypeVariantBxxniv,
} from "./privacy-budget-type-variant-bxxniv.js";

export type MembershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplate = {
  /** Specifies the type of the privacy budget template. */
  privacyBudgetType: PrivacyBudgetTypeVariantBxxniv;
  /** Exactly one member is set. */
  parameters?: PrivacyBudgetTemplateUpdateParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplateSchema: Schema<MembershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplate> =
  s.object<MembershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplate>(
    {
      privacyBudgetType: privacyBudgetTypeVariantBxxnivSchema,
      parameters: s.optional(s.lazy(() => privacyBudgetTemplateUpdateParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
