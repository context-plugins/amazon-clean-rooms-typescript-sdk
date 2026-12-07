import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoRefreshCalendarmonthSchema,
  type AutoRefreshCalendarmonth,
} from "./auto-refresh-calendarmonth.js";
import {
  privacyBudgetTemplateParametersOutputSchema,
  type PrivacyBudgetTemplateParametersOutput,
} from "./privacy-budget-template-parameters-output.js";
import {
  privacyBudgetTypeVariantBxxnivSchema,
  type PrivacyBudgetTypeVariantBxxniv,
} from "./privacy-budget-type-variant-bxxniv.js";

export type PrivacyBudgetTemplate = {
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
  /** The time at which the privacy budget template was created. */
  createTime: string;
  /** The most recent time at which the privacy budget template was updated. */
  updateTime: string;
  /** Specifies the type of the privacy budget template. */
  privacyBudgetType: PrivacyBudgetTypeVariantBxxniv;
  /**
   * How often the privacy budget refreshes. If you plan to regularly bring new data into the
   * collaboration, use CALENDAR_MONTH to automatically get a new privacy budget for the
   * collaboration every calendar month. Choosing this option allows arbitrary amounts of
   * information to be revealed about rows of the data when repeatedly queried across refreshes.
   * Avoid choosing this if the same rows will be repeatedly queried between privacy budget
   * refreshes.
   */
  autoRefresh: AutoRefreshCalendarmonth;
  /** Exactly one member is set. */
  parameters: PrivacyBudgetTemplateParametersOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyBudgetTemplateSchema: Schema<PrivacyBudgetTemplate> = s.object<PrivacyBudgetTemplate>(
  {
    id: s.string(),
    arn: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    collaborationId: s.string(),
    collaborationArn: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    privacyBudgetType: privacyBudgetTypeVariantBxxnivSchema,
    autoRefresh: autoRefreshCalendarmonthSchema,
    parameters: privacyBudgetTemplateParametersOutputSchema,
  },
  { additionalProperties: s.json() },
);
