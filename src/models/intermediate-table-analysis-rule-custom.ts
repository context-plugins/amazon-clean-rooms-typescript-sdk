import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalAnalysesIntermediateTableAnalysisRuleCustomSchema,
  type AdditionalAnalysesIntermediateTableAnalysisRuleCustom,
} from "./additional-analyses-intermediate-table-analysis-rule-custom.js";
import { aggregationThresholdSchema, type AggregationThreshold } from "./aggregation-threshold.js";
import { comparisonControlsSchema, type ComparisonControls } from "./comparison-controls.js";
import {
  differentialPrivacyConfigurationSchema,
  type DifferentialPrivacyConfiguration,
} from "./differential-privacy-configuration.js";

export type IntermediateTableAnalysisRuleCustom = {
  /** The list of allowed analyses that can be performed on the intermediate table. */
  allowedAnalyses?: string[];
  /**
   * The setting that controls whether additional analyses are allowed on the intermediate table.
   */
  additionalAnalyses?: AdditionalAnalysesIntermediateTableAnalysisRuleCustom;
  /** The list of allowed additional analyses for the intermediate table. */
  allowedAdditionalAnalyses?: string[];
  /** The list of Amazon Web Services account IDs for the allowed analysis providers. */
  allowedAnalysisProviders?: string[];
  /**
   * The list of Amazon Web Services account IDs that are allowed to receive results from queries
   * run on the intermediate table.
   */
  allowedResultReceivers?: string[];
  differentialPrivacy?: DifferentialPrivacyConfiguration;
  /** The list of columns that are not allowed in the query output. */
  disallowedOutputColumns?: string[];
  /**
   * The aggregation thresholds that each query output group must satisfy. Clean Rooms filters out
   * any group that represents fewer than the specified number of distinct identities. You can
   * specify at most one threshold. You can't use aggregation thresholds with differential privacy,
   * or when allowedAnalyses allows only jobs.
   */
  aggregationThresholds?: AggregationThreshold[];
  comparisonControls?: ComparisonControls;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableAnalysisRuleCustomSchema: Schema<IntermediateTableAnalysisRuleCustom> =
  s.object<IntermediateTableAnalysisRuleCustom>(
    {
      allowedAnalyses: s.optional(s.array(s.string())),
      additionalAnalyses: s.optional(
        s.lazy(() => additionalAnalysesIntermediateTableAnalysisRuleCustomSchema),
      ),
      allowedAdditionalAnalyses: s.optional(s.array(s.string())),
      allowedAnalysisProviders: s.optional(s.array(s.string())),
      allowedResultReceivers: s.optional(s.array(s.string())),
      differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyConfigurationSchema)),
      disallowedOutputColumns: s.optional(s.array(s.string())),
      aggregationThresholds: s.optional(s.array(s.lazy(() => aggregationThresholdSchema))),
      comparisonControls: s.optional(s.lazy(() => comparisonControlsSchema)),
    },
    { additionalProperties: s.json() },
  );
