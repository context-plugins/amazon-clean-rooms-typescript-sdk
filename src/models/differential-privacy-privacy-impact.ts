import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  differentialPrivacyPreviewAggregationSchema,
  type DifferentialPrivacyPreviewAggregation,
} from "./differential-privacy-preview-aggregation.js";

export type DifferentialPrivacyPrivacyImpact = {
  /** The number of aggregation functions that you can perform. */
  aggregations: DifferentialPrivacyPreviewAggregation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyPrivacyImpactSchema: Schema<DifferentialPrivacyPrivacyImpact> =
  s.object<DifferentialPrivacyPrivacyImpact>(
    {
      aggregations: s.array(s.lazy(() => differentialPrivacyPreviewAggregationSchema)),
    },
    { additionalProperties: s.json() },
  );
