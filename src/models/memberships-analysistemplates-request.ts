import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisParameterSchema, type AnalysisParameter } from "./analysis-parameter.js";
import { analysisSchemaSchema, type AnalysisSchema } from "./analysis-schema.js";
import { analysisSourceSchema, type AnalysisSource } from "./analysis-source.js";
import {
  errorMessageConfigurationSchema,
  type ErrorMessageConfiguration,
} from "./error-message-configuration.js";
import { formatSchema, type Format } from "./format.js";
import { syntheticDataParametersSchema, type SyntheticDataParameters } from "./synthetic-data-parameters.js";

export type MembershipsAnalysistemplatesRequest = {
  /** The description of the analysis template. */
  description?: string;
  /** The name of the analysis template. */
  name: string;
  /** The format of the analysis template. */
  format: Format;
  /** Exactly one member is set. */
  source: AnalysisSource;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  /** The parameters of the analysis template. */
  analysisParameters?: AnalysisParameter[];
  schema?: AnalysisSchema;
  errorMessageConfiguration?: ErrorMessageConfiguration;
  /** Exactly one member is set. */
  syntheticDataParameters?: SyntheticDataParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsAnalysistemplatesRequestSchema: Schema<MembershipsAnalysistemplatesRequest> =
  s.object<MembershipsAnalysistemplatesRequest>(
    {
      description: s.optional(s.string()),
      name: s.string(),
      format: formatSchema,
      source: analysisSourceSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      analysisParameters: s.optional(s.array(s.lazy(() => analysisParameterSchema))),
      schema: s.optional(s.lazy(() => analysisSchemaSchema)),
      errorMessageConfiguration: s.optional(s.lazy(() => errorMessageConfigurationSchema)),
      syntheticDataParameters: s.optional(s.lazy(() => syntheticDataParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
