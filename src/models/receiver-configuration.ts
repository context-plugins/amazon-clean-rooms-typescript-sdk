import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisTypeAwsCleanRoomsServiceProtectedQueriesApiSchema,
  type AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi,
} from "./analysis-type-aws-clean-rooms-service-protected-queries-api.js";
import { configurationDetailsSchema, type ConfigurationDetails } from "./configuration-details.js";

export type ReceiverConfiguration = {
  /**
   * The type of analysis for the protected query. The results of the query can be analyzed directly
   * (DIRECT_ANALYSIS) or used as input into additional analyses (ADDITIONAL_ANALYSIS), such as a
   * query that is a seed for a lookalike ML model.
   */
  analysisType: AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi;
  /** Exactly one member is set. */
  configurationDetails?: ConfigurationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const receiverConfigurationSchema: Schema<ReceiverConfiguration> = s.object<ReceiverConfiguration>(
  {
    analysisType: analysisTypeAwsCleanRoomsServiceProtectedQueriesApiSchema,
    configurationDetails: s.optional(s.lazy(() => configurationDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
