import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisMethodConfiguredTablesRequestSchema,
  type AnalysisMethodConfiguredTablesRequest,
} from "./analysis-method-configured-tables-request.js";
import { selectedAnalysisMethodSchema, type SelectedAnalysisMethod } from "./selected-analysis-method.js";
import { tableReferenceSchema, type TableReference } from "./table-reference.js";

export type ConfiguredTablesRequest = {
  /** The name of the configured table. */
  name: string;
  /** A description for the configured table. */
  description?: string;
  /** Exactly one member is set. */
  tableReference: TableReference;
  /** The columns of the underlying table that can be used by collaborations or analysis rules. */
  allowedColumns: string[];
  /**
   * The analysis method allowed for the configured tables. DIRECT_QUERY allows SQL queries to be
   * run directly on this table. DIRECT_JOB allows PySpark jobs to be run directly on this table.
   * MULTIPLE allows both SQL queries and PySpark jobs to be run directly on this table.
   */
  analysisMethod: AnalysisMethodConfiguredTablesRequest;
  /**
   * The analysis methods to enable for the configured table. When configured, you must specify at
   * least two analysis methods.
   */
  selectedAnalysisMethods?: SelectedAnalysisMethod[];
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTablesRequestSchema: Schema<ConfiguredTablesRequest> =
  s.object<ConfiguredTablesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      tableReference: tableReferenceSchema,
      allowedColumns: s.array(s.string()),
      analysisMethod: analysisMethodConfiguredTablesRequestSchema,
      selectedAnalysisMethods: s.optional(s.array(s.lazy(() => selectedAnalysisMethodSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
