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
  privacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApiSchema,
  type PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi,
} from "./privacy-budget-type-aws-clean-rooms-service-privacybudgettemplates-api.js";

export type CollaborationPrivacyBudgetTemplate = {
  /** The unique identifier of the collaboration privacy budget template. */
  id: string;
  /** The ARN of the collaboration privacy budget template. */
  arn: string;
  /**
   * The unique identifier of the collaboration that includes this collaboration privacy budget
   * template.
   */
  collaborationId: string;
  /** The ARN of the collaboration that includes this collaboration privacy budget template. */
  collaborationArn: string;
  /**
   * The unique identifier of the account that created this collaboration privacy budget template.
   */
  creatorAccountId: string;
  /** The time at which the collaboration privacy budget template was created. */
  createTime: string;
  /** The most recent time at which the collaboration privacy budget template was updated. */
  updateTime: string;
  /** The type of privacy budget template. */
  privacyBudgetType: PrivacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApi;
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

export const collaborationPrivacyBudgetTemplateSchema: Schema<CollaborationPrivacyBudgetTemplate> =
  s.object<CollaborationPrivacyBudgetTemplate>(
    {
      id: s.string(),
      arn: s.string(),
      collaborationId: s.string(),
      collaborationArn: s.string(),
      creatorAccountId: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      privacyBudgetType: privacyBudgetTypeAwsCleanRoomsServicePrivacybudgettemplatesApiSchema,
      autoRefresh: autoRefreshCalendarmonthSchema,
      parameters: privacyBudgetTemplateParametersOutputSchema,
    },
    { additionalProperties: s.json() },
  );
