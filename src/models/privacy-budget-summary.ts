import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privacyBudgetSchema, type PrivacyBudget } from "./privacy-budget.js";
import {
  typePrivacyBudgetSummarySchema,
  type TypePrivacyBudgetSummary,
} from "./type-privacy-budget-summary.js";

export type PrivacyBudgetSummary = {
  /** The unique identifier of the privacy budget. */
  id: string;
  /** The unique identifier of the privacy budget template. */
  privacyBudgetTemplateId: string;
  /** The ARN of the privacy budget template. */
  privacyBudgetTemplateArn: string;
  /** The identifier for a membership resource. */
  membershipId: string;
  /** The Amazon Resource Name (ARN) of the member who created the privacy budget summary. */
  membershipArn: string;
  /** The unique identifier of the collaboration that contains this privacy budget. */
  collaborationId: string;
  /** The ARN of the collaboration that contains this privacy budget. */
  collaborationArn: string;
  /** Specifies the type of the privacy budget. */
  type: TypePrivacyBudgetSummary;
  /** The time at which the privacy budget was created. */
  createTime: string;
  /** The most recent time at which the privacy budget was updated. */
  updateTime: string;
  /** Exactly one member is set. */
  budget: PrivacyBudget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyBudgetSummarySchema: Schema<PrivacyBudgetSummary> = s.object<PrivacyBudgetSummary>(
  {
    id: s.string(),
    privacyBudgetTemplateId: s.string(),
    privacyBudgetTemplateArn: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    collaborationId: s.string(),
    collaborationArn: s.string(),
    type: typePrivacyBudgetSummarySchema,
    createTime: s.string(),
    updateTime: s.string(),
    budget: privacyBudgetSchema,
  },
  { additionalProperties: s.json() },
);
