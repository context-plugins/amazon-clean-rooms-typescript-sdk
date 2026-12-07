import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisMethodSchema, type AnalysisMethod } from "./analysis-method.js";
import { selectedAnalysisMethodSchema, type SelectedAnalysisMethod } from "./selected-analysis-method.js";
import { tableReferenceSchema, type TableReference } from "./table-reference.js";

export type ConfiguredTablesRequestUpdateConfiguredTable = {
  /** A new name for the configured table. */
  name?: string;
  /** A new description for the configured table. */
  description?: string;
  /** Exactly one member is set. */
  tableReference?: TableReference;
  /** The columns of the underlying table that can be used by collaborations or analysis rules. */
  allowedColumns?: string[];
  /**
   * The analysis method for the configured table. DIRECT_QUERY allows SQL queries to be run
   * directly on this table. DIRECT_JOB allows PySpark jobs to be run directly on this table.
   * MULTIPLE allows both SQL queries and PySpark jobs to be run directly on this table.
   */
  analysisMethod?: AnalysisMethod;
  /** The selected analysis methods for the table configuration update. */
  selectedAnalysisMethods?: SelectedAnalysisMethod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTablesRequestUpdateConfiguredTableSchema: Schema<ConfiguredTablesRequestUpdateConfiguredTable> =
  s.object<ConfiguredTablesRequestUpdateConfiguredTable>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      tableReference: s.optional(s.lazy(() => tableReferenceSchema)),
      allowedColumns: s.optional(s.array(s.string())),
      analysisMethod: s.optional(s.lazy(() => analysisMethodSchema)),
      selectedAnalysisMethods: s.optional(s.array(s.lazy(() => selectedAnalysisMethodSchema))),
    },
    { additionalProperties: s.json() },
  );
