import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privacyBudgetSchema, type PrivacyBudget } from "./privacy-budget.js";
import {
  typeCollaborationPrivacyBudgetSummarySchema,
  type TypeCollaborationPrivacyBudgetSummary,
} from "./type-collaboration-privacy-budget-summary.js";

export type CollaborationPrivacyBudgetSummary = {
  /** The unique identifier of the collaboration privacy budget. */
  id: string;
  /** The unique identifier of the collaboration privacy budget template. */
  privacyBudgetTemplateId: string;
  /** The ARN of the collaboration privacy budget template. */
  privacyBudgetTemplateArn: string;
  /** The unique identifier of the collaboration that includes this privacy budget. */
  collaborationId: string;
  /** The ARN of the collaboration that includes this privacy budget. */
  collaborationArn: string;
  /** The unique identifier of the account that created this privacy budget. */
  creatorAccountId: string;
  /** The type of privacy budget template. */
  type: TypeCollaborationPrivacyBudgetSummary;
  /** The time at which the privacy budget was created. */
  createTime: string;
  /** The most recent time at which the privacy budget was updated. */
  updateTime: string;
  /** Exactly one member is set. */
  budget: PrivacyBudget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationPrivacyBudgetSummarySchema: Schema<CollaborationPrivacyBudgetSummary> =
  s.object<CollaborationPrivacyBudgetSummary>(
    {
      id: s.string(),
      privacyBudgetTemplateId: s.string(),
      privacyBudgetTemplateArn: s.string(),
      collaborationId: s.string(),
      collaborationArn: s.string(),
      creatorAccountId: s.string(),
      type: typeCollaborationPrivacyBudgetSummarySchema,
      createTime: s.string(),
      updateTime: s.string(),
      budget: privacyBudgetSchema,
    },
    { additionalProperties: s.json() },
  );
