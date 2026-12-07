import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisTemplateValidationStatusReasonSchema,
  type AnalysisTemplateValidationStatusReason,
} from "./analysis-template-validation-status-reason.js";
import {
  statusAwsCleanRoomsServiceAnalysistemplatesApiSchema,
  type StatusAwsCleanRoomsServiceAnalysistemplatesApi,
} from "./status-aws-clean-rooms-service-analysistemplates-api.js";

export type AnalysisTemplateValidationStatusDetail = {
  /** The type of validation that was performed. @default "DIFFERENTIAL_PRIVACY" */
  type?: "DIFFERENTIAL_PRIVACY";
  /** The status of the validation. */
  status: StatusAwsCleanRoomsServiceAnalysistemplatesApi;
  /** The reasons for the validation results. */
  reasons?: AnalysisTemplateValidationStatusReason[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisTemplateValidationStatusDetailSchema: Schema<AnalysisTemplateValidationStatusDetail> =
  s.object<AnalysisTemplateValidationStatusDetail>(
    {
      type: s.defaulted(s.literal("DIFFERENTIAL_PRIVACY"), "DIFFERENTIAL_PRIVACY"),
      status: statusAwsCleanRoomsServiceAnalysistemplatesApiSchema,
      reasons: s.optional(s.array(s.lazy(() => analysisTemplateValidationStatusReasonSchema))),
    },
    { additionalProperties: s.json() },
  );
