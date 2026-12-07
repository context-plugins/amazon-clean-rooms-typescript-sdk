import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privacyBudgetTypeVariantJvvhnlSchema,
  type PrivacyBudgetTypeVariantJvvhnl,
} from "./privacy-budget-type-variant-jvvhnl.js";

export type PrivacyBudgetTemplateSummary = {
  /** The unique identifier of the privacy budget template. */
  id: string;
  /** The ARN of the privacy budget template. */
  arn: string;
  /** The identifier for a membership resource. */
  membershipId: string;
  /** The Amazon Resource Name (ARN) of the member who created the privacy budget template. */
  membershipArn: string;
  /** The unique ID of the collaboration that contains this privacy budget template. */
  collaborationId: string;
  /** The ARN of the collaboration that contains this privacy budget template. */
  collaborationArn: string;
  /** The type of the privacy budget template. */
  privacyBudgetType: PrivacyBudgetTypeVariantJvvhnl;
  /** The time at which the privacy budget template was created. */
  createTime: string;
  /** The most recent time at which the privacy budget template was updated. */
  updateTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyBudgetTemplateSummarySchema: Schema<PrivacyBudgetTemplateSummary> =
  s.object<PrivacyBudgetTemplateSummary>(
    {
      id: s.string(),
      arn: s.string(),
      membershipId: s.string(),
      membershipArn: s.string(),
      collaborationId: s.string(),
      collaborationArn: s.string(),
      privacyBudgetType: privacyBudgetTypeVariantJvvhnlSchema,
      createTime: s.string(),
      updateTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
