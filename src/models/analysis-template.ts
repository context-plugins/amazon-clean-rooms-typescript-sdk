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
import { formatSchema, type Format } from "./format.js";
import { syntheticDataParametersSchema, type SyntheticDataParameters } from "./synthetic-data-parameters.js";

export type AnalysisTemplate = {
  /** The identifier for the analysis template. */
  id: string;
  /** The Amazon Resource Name (ARN) of the analysis template. */
  arn: string;
  /** The unique ID for the associated collaboration of the analysis template. */
  collaborationId: string;
  /** The unique ARN for the analysis template’s associated collaboration. */
  collaborationArn: string;
  /** The identifier of a member who created the analysis template. */
  membershipId: string;
  /** The Amazon Resource Name (ARN) of the member who created the analysis template. */
  membershipArn: string;
  /** The description of the analysis template. */
  description?: string;
  /** The name of the analysis template. */
  name: string;
  /** The time that the analysis template was created. */
  createTime: string;
  /** The time that the analysis template was last updated. */
  updateTime: string;
  schema: AnalysisSchema;
  /** The format of the analysis template. */
  format: Format;
  /** Exactly one member is set. */
  source: AnalysisSource;
  /** Exactly one member is set. */
  sourceMetadata?: AnalysisSourceMetadata;
  /** The parameters of the analysis template. */
  analysisParameters?: AnalysisParameter[];
  /** Information about the validations performed on the analysis template. */
  validations?: AnalysisTemplateValidationStatusDetail[];
  errorMessageConfiguration?: ErrorMessageConfiguration;
  /** Exactly one member is set. */
  syntheticDataParameters?: SyntheticDataParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisTemplateSchema: Schema<AnalysisTemplate> = s.object<AnalysisTemplate>(
  {
    id: s.string(),
    arn: s.string(),
    collaborationId: s.string(),
    collaborationArn: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    description: s.optional(s.string()),
    name: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    schema: analysisSchemaSchema,
    format: formatSchema,
    source: analysisSourceSchema,
    sourceMetadata: s.optional(s.lazy(() => analysisSourceMetadataSchema)),
    analysisParameters: s.optional(s.array(s.lazy(() => analysisParameterSchema))),
    validations: s.optional(s.array(s.lazy(() => analysisTemplateValidationStatusDetailSchema))),
    errorMessageConfiguration: s.optional(s.lazy(() => errorMessageConfigurationSchema)),
    syntheticDataParameters: s.optional(s.lazy(() => syntheticDataParametersSchema)),
  },
  { additionalProperties: s.json() },
);
