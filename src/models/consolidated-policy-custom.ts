import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalAnalysesConsolidatedPolicyCustomSchema,
  type AdditionalAnalysesConsolidatedPolicyCustom,
} from "./additional-analyses-consolidated-policy-custom.js";
import { aggregationThresholdSchema, type AggregationThreshold } from "./aggregation-threshold.js";
import { comparisonControlsSchema, type ComparisonControls } from "./comparison-controls.js";
import {
  differentialPrivacyConfigurationSchema,
  type DifferentialPrivacyConfiguration,
} from "./differential-privacy-configuration.js";

export type ConsolidatedPolicyCustom = {
  /** The allowed analyses. */
  allowedAnalyses: string[];
  /** The allowed analysis providers. */
  allowedAnalysisProviders?: string[];
  /** Additional analyses for the consolidated policy. */
  additionalAnalyses?: AdditionalAnalysesConsolidatedPolicyCustom;
  /** Disallowed output columns */
  disallowedOutputColumns?: string[];
  differentialPrivacy?: DifferentialPrivacyConfiguration;
  /** The aggregation thresholds for the consolidated policy. */
  aggregationThresholds?: AggregationThreshold[];
  comparisonControls?: ComparisonControls;
  /** The allowed result receivers. */
  allowedResultReceivers?: string[];
  /** The additional analyses allowed by the consolidated policy. */
  allowedAdditionalAnalyses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consolidatedPolicyCustomSchema: Schema<ConsolidatedPolicyCustom> =
  s.object<ConsolidatedPolicyCustom>(
    {
      allowedAnalyses: s.array(s.string()),
      allowedAnalysisProviders: s.optional(s.array(s.string())),
      additionalAnalyses: s.optional(s.lazy(() => additionalAnalysesConsolidatedPolicyCustomSchema)),
      disallowedOutputColumns: s.optional(s.array(s.string())),
      differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyConfigurationSchema)),
      aggregationThresholds: s.optional(s.array(s.lazy(() => aggregationThresholdSchema))),
      comparisonControls: s.optional(s.lazy(() => comparisonControlsSchema)),
      allowedResultReceivers: s.optional(s.array(s.string())),
      allowedAdditionalAnalyses: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
