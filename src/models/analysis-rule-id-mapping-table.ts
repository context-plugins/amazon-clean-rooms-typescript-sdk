import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryConstraintSchema, type QueryConstraint } from "./query-constraint.js";

export type AnalysisRuleIdMappingTable = {
  /** The columns that query runners are allowed to use in an INNER JOIN statement. */
  joinColumns: string[];
  /** The query constraints of the analysis rule ID mapping table. */
  queryConstraints: QueryConstraint[];
  /** The columns that query runners are allowed to select, group by, or filter by. */
  dimensionColumns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRuleIdMappingTableSchema: Schema<AnalysisRuleIdMappingTable> =
  s.object<AnalysisRuleIdMappingTable>(
    {
      joinColumns: s.array(s.string()),
      queryConstraints: s.array(s.lazy(() => queryConstraintSchema)),
      dimensionColumns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
