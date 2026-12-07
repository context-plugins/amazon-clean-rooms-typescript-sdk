import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsCleanRoomsServiceAnalysistemplatesApiSchema,
  type TypeAwsCleanRoomsServiceAnalysistemplatesApi,
} from "./type-aws-clean-rooms-service-analysistemplates-api.js";

export type AnalysisParameter = {
  /**
   * The name of the parameter. The name must use only alphanumeric or underscore (_) characters.
   */
  name: string;
  /** The type of parameter. */
  type: TypeAwsCleanRoomsServiceAnalysistemplatesApi;
  /**
   * Optional. The default value that is applied in the analysis template. The member who can query
   * can override this value in the query editor.
   */
  defaultValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisParameterSchema: Schema<AnalysisParameter> = s.object<AnalysisParameter>(
  {
    name: s.string(),
    type: typeAwsCleanRoomsServiceAnalysistemplatesApiSchema,
    defaultValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
