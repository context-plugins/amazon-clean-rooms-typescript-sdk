import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalAnalysesSchema, type AdditionalAnalyses } from "./additional-analyses.js";
import { aggregationThresholdSchema, type AggregationThreshold } from "./aggregation-threshold.js";
import { comparisonControlsSchema, type ComparisonControls } from "./comparison-controls.js";
import {
  differentialPrivacyConfigurationSchema,
  type DifferentialPrivacyConfiguration,
} from "./differential-privacy-configuration.js";

export type AnalysisRuleCustom = {
  /** The ARN of the analysis templates that are allowed by the custom analysis rule. */
  allowedAnalyses: string[];
  /**
   * The IDs of the Amazon Web Services accounts that are allowed to query by the custom analysis
   * rule. Required when allowedAnalyses is ANY_QUERY.
   */
  allowedAnalysisProviders?: string[];
  /**
   * An indicator as to whether additional analyses (such as Clean Rooms ML) can be applied to the
   * output of the direct query.
   */
  additionalAnalyses?: AdditionalAnalyses;
  /** A list of columns that aren't allowed to be shown in the query output. */
  disallowedOutputColumns?: string[];
  differentialPrivacy?: DifferentialPrivacyConfiguration;
  /**
   * The aggregation thresholds that each query output group must satisfy. Clean Rooms filters out
   * any group that represents fewer than the specified number of distinct identities. You can
   * specify at most one threshold. You can't use aggregation thresholds with differential privacy,
   * or when allowedAnalyses allows only jobs.
   */
  aggregationThresholds?: AggregationThreshold[];
  comparisonControls?: ComparisonControls;
  /**
   * The list of Amazon Web Services account IDs that are allowed to receive results from queries
   * run on the configured table.
   */
  allowedResultReceivers?: string[];
  /** The list of allowed additional analyses for the custom analysis rule. */
  allowedAdditionalAnalyses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRuleCustomSchema: Schema<AnalysisRuleCustom> = s.object<AnalysisRuleCustom>(
  {
    allowedAnalyses: s.array(s.string()),
    allowedAnalysisProviders: s.optional(s.array(s.string())),
    additionalAnalyses: s.optional(s.lazy(() => additionalAnalysesSchema)),
    disallowedOutputColumns: s.optional(s.array(s.string())),
    differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyConfigurationSchema)),
    aggregationThresholds: s.optional(s.array(s.lazy(() => aggregationThresholdSchema))),
    comparisonControls: s.optional(s.lazy(() => comparisonControlsSchema)),
    allowedResultReceivers: s.optional(s.array(s.string())),
    allowedAdditionalAnalyses: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
