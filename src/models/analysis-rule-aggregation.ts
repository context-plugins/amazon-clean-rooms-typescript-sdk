import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalAnalysesAnalysisRuleAggregationSchema,
  type AdditionalAnalysesAnalysisRuleAggregation,
} from "./additional-analyses-analysis-rule-aggregation.js";
import { aggregateColumnSchema, type AggregateColumn } from "./aggregate-column.js";
import { aggregationConstraintSchema, type AggregationConstraint } from "./aggregation-constraint.js";

export type AnalysisRuleAggregation = {
  /** The columns that query runners are allowed to use in aggregation queries. */
  aggregateColumns: AggregateColumn[];
  /**
   * Columns in configured table that can be used in join statements and/or as aggregate columns.
   * They can never be outputted directly.
   */
  joinColumns: string[];
  /**
   * Control that requires member who runs query to do a join with their configured table and/or
   * other configured table in query.
   */
  joinRequired?: string;
  /**
   * Which logical operators (if any) are to be used in an INNER JOIN match condition. Default is
   * AND.
   */
  allowedJoinOperators?: string[];
  /** The columns that query runners are allowed to select, group by, or filter by. */
  dimensionColumns: string[];
  /**
   * Set of scalar functions that are allowed to be used on dimension columns and the output of
   * aggregation of metrics.
   */
  scalarFunctions: string[];
  /**
   * Columns that must meet a specific threshold value (after an aggregation function is applied to
   * it) for each output row to be returned.
   */
  outputConstraints: AggregationConstraint[];
  /**
   * An indicator as to whether additional analyses (such as Clean Rooms ML) can be applied to the
   * output of the direct query. The additionalAnalyses parameter is currently supported for the
   * list analysis rule (AnalysisRuleList) and the custom analysis rule (AnalysisRuleCustom).
   */
  additionalAnalyses?: AdditionalAnalysesAnalysisRuleAggregation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRuleAggregationSchema: Schema<AnalysisRuleAggregation> =
  s.object<AnalysisRuleAggregation>(
    {
      aggregateColumns: s.array(s.lazy(() => aggregateColumnSchema)),
      joinColumns: s.array(s.string()),
      joinRequired: s.optional(s.string()),
      allowedJoinOperators: s.optional(s.array(s.string())),
      dimensionColumns: s.array(s.string()),
      scalarFunctions: s.array(s.string()),
      outputConstraints: s.array(s.lazy(() => aggregationConstraintSchema)),
      additionalAnalyses: s.optional(s.lazy(() => additionalAnalysesAnalysisRuleAggregationSchema)),
    },
    { additionalProperties: s.json() },
  );
