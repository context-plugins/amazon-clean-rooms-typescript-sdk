import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privacyBudgetTypeVariantJvvhnlSchema,
  type PrivacyBudgetTypeVariantJvvhnl,
} from "./privacy-budget-type-variant-jvvhnl.js";

export type CollaborationPrivacyBudgetTemplateSummary = {
  /** The unique identifier of the collaboration privacy budget template. */
  id: string;
  /** The ARN of the collaboration privacy budget template. */
  arn: string;
  /**
   * The unique identifier of the collaboration that contains this collaboration privacy budget
   * template.
   */
  collaborationId: string;
  /** The ARN of the collaboration that contains this collaboration privacy budget template. */
  collaborationArn: string;
  /**
   * The unique identifier of the account that created this collaboration privacy budget template.
   */
  creatorAccountId: string;
  /** The type of the privacy budget template. */
  privacyBudgetType: PrivacyBudgetTypeVariantJvvhnl;
  /** The time at which the collaboration privacy budget template was created. */
  createTime: string;
  /** The most recent time at which the collaboration privacy budget template was updated. */
  updateTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationPrivacyBudgetTemplateSummarySchema: Schema<CollaborationPrivacyBudgetTemplateSummary> =
  s.object<CollaborationPrivacyBudgetTemplateSummary>(
    {
      id: s.string(),
      arn: s.string(),
      collaborationId: s.string(),
      collaborationArn: s.string(),
      creatorAccountId: s.string(),
      privacyBudgetType: privacyBudgetTypeVariantJvvhnlSchema,
      createTime: s.string(),
      updateTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
