import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalAnalysesConsolidatedPolicyAggregationSchema,
  type AdditionalAnalysesConsolidatedPolicyAggregation,
} from "./additional-analyses-consolidated-policy-aggregation.js";
import { aggregateColumnSchema, type AggregateColumn } from "./aggregate-column.js";
import { aggregationConstraintSchema, type AggregationConstraint } from "./aggregation-constraint.js";

export type ConsolidatedPolicyAggregation = {
  /** Aggregate columns in consolidated policy aggregation. */
  aggregateColumns: AggregateColumn[];
  /** The columns to join on. */
  joinColumns: string[];
  /** Join required */
  joinRequired?: string;
  /** The allowed join operators. */
  allowedJoinOperators?: string[];
  /** The dimension columns of the consolidated policy aggregation. */
  dimensionColumns: string[];
  /** The scalar functions. */
  scalarFunctions: string[];
  /** The output constraints of the consolidated policy aggregation. */
  outputConstraints: AggregationConstraint[];
  /** Additional analyses for the consolidated policy aggregation. */
  additionalAnalyses?: AdditionalAnalysesConsolidatedPolicyAggregation;
  /** The allowed result receivers. */
  allowedResultReceivers?: string[];
  /** The additional analyses allowed by the consolidated policy aggregation. */
  allowedAdditionalAnalyses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consolidatedPolicyAggregationSchema: Schema<ConsolidatedPolicyAggregation> =
  s.object<ConsolidatedPolicyAggregation>(
    {
      aggregateColumns: s.array(s.lazy(() => aggregateColumnSchema)),
      joinColumns: s.array(s.string()),
      joinRequired: s.optional(s.string()),
      allowedJoinOperators: s.optional(s.array(s.string())),
      dimensionColumns: s.array(s.string()),
      scalarFunctions: s.array(s.string()),
      outputConstraints: s.array(s.lazy(() => aggregationConstraintSchema)),
      additionalAnalyses: s.optional(s.lazy(() => additionalAnalysesConsolidatedPolicyAggregationSchema)),
      allowedResultReceivers: s.optional(s.array(s.string())),
      allowedAdditionalAnalyses: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
