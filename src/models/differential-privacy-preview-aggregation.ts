import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDifferentialPrivacyPreviewAggregationSchema,
  type TypeDifferentialPrivacyPreviewAggregation,
} from "./type-differential-privacy-preview-aggregation.js";

export type DifferentialPrivacyPreviewAggregation = {
  /** The type of aggregation function. */
  type: TypeDifferentialPrivacyPreviewAggregation;
  /**
   * The maximum number of aggregations that the member who can query can run given the epsilon and
   * noise parameters.
   */
  maxCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyPreviewAggregationSchema: Schema<DifferentialPrivacyPreviewAggregation> =
  s.object<DifferentialPrivacyPreviewAggregation>(
    {
      type: typeDifferentialPrivacyPreviewAggregationSchema,
      maxCount: s.int(),
    },
    { additionalProperties: s.json() },
  );
