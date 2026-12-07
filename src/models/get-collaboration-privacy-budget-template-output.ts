import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationPrivacyBudgetTemplateSchema,
  type CollaborationPrivacyBudgetTemplate,
} from "./collaboration-privacy-budget-template.js";

export type GetCollaborationPrivacyBudgetTemplateOutput = {
  collaborationPrivacyBudgetTemplate: CollaborationPrivacyBudgetTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCollaborationPrivacyBudgetTemplateOutputSchema: Schema<GetCollaborationPrivacyBudgetTemplateOutput> =
  s.object<GetCollaborationPrivacyBudgetTemplateOutput>(
    {
      collaborationPrivacyBudgetTemplate: collaborationPrivacyBudgetTemplateSchema,
    },
    { additionalProperties: s.json() },
  );
