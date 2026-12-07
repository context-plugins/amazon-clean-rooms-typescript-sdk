import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisParameterSchema, type AnalysisParameter } from "./analysis-parameter.js";
import { analysisSchemaSchema, type AnalysisSchema } from "./analysis-schema.js";
import { analysisSourceMetadataSchema, type AnalysisSourceMetadata } from "./analysis-source-metadata.js";
import { analysisSourceSchema, type AnalysisSource } from "./analysis-source.js";
import {
  analysisTemplateValidationStatusDetailSchema,
  type AnalysisTemplateValidationStatusDetail,
} from "./analysis-template-validation-status-detail.js";
import {
  errorMessageConfigurationSchema,
  type ErrorMessageConfiguration,
} from "./error-message-configuration.js";
import {
  formatCollaborationAnalysisTemplateSchema,
  type FormatCollaborationAnalysisTemplate,
} from "./format-collaboration-analysis-template.js";
import { syntheticDataParametersSchema, type SyntheticDataParameters } from "./synthetic-data-parameters.js";

export type CollaborationAnalysisTemplate = {
  /** The identifier of the analysis template. */
  id: string;
  /** The Amazon Resource Name (ARN) of the analysis template. */
  arn: string;
  /**
   * A unique identifier for the collaboration that the analysis templates belong to. Currently
   * accepts collaboration ID.
   */
  collaborationId: string;
  /** The unique ARN for the analysis template’s associated collaboration. */
  collaborationArn: string;
  /** The description of the analysis template. */
  description?: string;
  /**
   * The identifier used to reference members of the collaboration. Currently only supports Amazon
   * Web Services account ID.
   */
  creatorAccountId: string;
  /** The name of the analysis template. */
  name: string;
  /** The time that the analysis template within a collaboration was created. */
  createTime: string;
  /** The time that the analysis template in the collaboration was last updated. */
  updateTime: string;
  schema: AnalysisSchema;
  /** The format of the analysis template in the collaboration. */
  format: FormatCollaborationAnalysisTemplate;
  /** Exactly one member is set. */
  source?: AnalysisSource;
  /** Exactly one member is set. */
  sourceMetadata?: AnalysisSourceMetadata;
  /** The analysis parameters that have been specified in the analysis template. */
  analysisParameters?: AnalysisParameter[];
  /** The validations that were performed. */
  validations?: AnalysisTemplateValidationStatusDetail[];
  errorMessageConfiguration?: ErrorMessageConfiguration;
  /** Exactly one member is set. */
  syntheticDataParameters?: SyntheticDataParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationAnalysisTemplateSchema: Schema<CollaborationAnalysisTemplate> =
  s.object<CollaborationAnalysisTemplate>(
    {
      id: s.string(),
      arn: s.string(),
      collaborationId: s.string(),
      collaborationArn: s.string(),
      description: s.optional(s.string()),
      creatorAccountId: s.string(),
      name: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      schema: analysisSchemaSchema,
      format: formatCollaborationAnalysisTemplateSchema,
      source: s.optional(s.lazy(() => analysisSourceSchema)),
      sourceMetadata: s.optional(s.lazy(() => analysisSourceMetadataSchema)),
      analysisParameters: s.optional(s.array(s.lazy(() => analysisParameterSchema))),
      validations: s.optional(s.array(s.lazy(() => analysisTemplateValidationStatusDetailSchema))),
      errorMessageConfiguration: s.optional(s.lazy(() => errorMessageConfigurationSchema)),
      syntheticDataParameters: s.optional(s.lazy(() => syntheticDataParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
