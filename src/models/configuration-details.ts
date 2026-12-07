import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directAnalysisConfigurationDetailsSchema,
  type DirectAnalysisConfigurationDetails,
} from "./direct-analysis-configuration-details.js";

/** Exactly one member is set. */
export type ConfigurationDetails = {
  directAnalysisConfigurationDetails?: DirectAnalysisConfigurationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationDetailsSchema: Schema<ConfigurationDetails> = s.object<ConfigurationDetails>(
  {
    directAnalysisConfigurationDetails: s.optional(s.lazy(() => directAnalysisConfigurationDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
