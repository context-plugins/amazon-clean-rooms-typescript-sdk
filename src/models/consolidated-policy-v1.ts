import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  consolidatedPolicyAggregationSchema,
  type ConsolidatedPolicyAggregation,
} from "./consolidated-policy-aggregation.js";
import {
  consolidatedPolicyCustomSchema,
  type ConsolidatedPolicyCustom,
} from "./consolidated-policy-custom.js";
import { consolidatedPolicyListSchema, type ConsolidatedPolicyList } from "./consolidated-policy-list.js";

/** Exactly one member is set. */
export type ConsolidatedPolicyV1 = {
  list?: ConsolidatedPolicyList;
  aggregation?: ConsolidatedPolicyAggregation;
  custom?: ConsolidatedPolicyCustom;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consolidatedPolicyV1Schema: Schema<ConsolidatedPolicyV1> = s.object<ConsolidatedPolicyV1>(
  {
    list: s.optional(s.lazy(() => consolidatedPolicyListSchema)),
    aggregation: s.optional(s.lazy(() => consolidatedPolicyAggregationSchema)),
    custom: s.optional(s.lazy(() => consolidatedPolicyCustomSchema)),
  },
  { additionalProperties: s.json() },
);
