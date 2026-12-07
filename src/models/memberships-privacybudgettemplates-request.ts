import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoRefreshMembershipsPrivacybudgettemplatesRequestSchema,
  type AutoRefreshMembershipsPrivacybudgettemplatesRequest,
} from "./auto-refresh-memberships-privacybudgettemplates-request.js";
import {
  privacyBudgetTemplateParametersInputSchema,
  type PrivacyBudgetTemplateParametersInput,
} from "./privacy-budget-template-parameters-input.js";
import {
  privacyBudgetTypeVariantBxxnivSchema,
  type PrivacyBudgetTypeVariantBxxniv,
} from "./privacy-budget-type-variant-bxxniv.js";

export type MembershipsPrivacybudgettemplatesRequest = {
  /**
   * How often the privacy budget refreshes. If you plan to regularly bring new data into the
   * collaboration, you can use CALENDAR_MONTH to automatically get a new privacy budget for the
   * collaboration every calendar month. Choosing this option allows arbitrary amounts of
   * information to be revealed about rows of the data when repeatedly queries across refreshes.
   * Avoid choosing this if the same rows will be repeatedly queried between privacy budget
   * refreshes.
   */
  autoRefresh?: AutoRefreshMembershipsPrivacybudgettemplatesRequest;
  /** Specifies the type of the privacy budget template. */
  privacyBudgetType: PrivacyBudgetTypeVariantBxxniv;
  /** Exactly one member is set. */
  parameters: PrivacyBudgetTemplateParametersInput;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsPrivacybudgettemplatesRequestSchema: Schema<MembershipsPrivacybudgettemplatesRequest> =
  s.object<MembershipsPrivacybudgettemplatesRequest>(
    {
      autoRefresh: s.optional(s.lazy(() => autoRefreshMembershipsPrivacybudgettemplatesRequestSchema)),
      privacyBudgetType: privacyBudgetTypeVariantBxxnivSchema,
      parameters: privacyBudgetTemplateParametersInputSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
