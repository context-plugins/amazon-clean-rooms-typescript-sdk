import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisMethodSchema, type AnalysisMethod } from "./analysis-method.js";
import {
  analysisRuleTypeVariantUrhsjbSchema,
  type AnalysisRuleTypeVariantUrhsjb,
} from "./analysis-rule-type-variant-urhsjb.js";
import { selectedAnalysisMethodSchema, type SelectedAnalysisMethod } from "./selected-analysis-method.js";
import { tableReferenceSchema, type TableReference } from "./table-reference.js";
import { tableTypeSchema, type TableType } from "./table-type.js";

export type ConfiguredTable = {
  /** The unique ID for the configured table. */
  id: string;
  /** The unique ARN for the configured table. */
  arn: string;
  /** A name for the configured table. */
  name: string;
  /** A description for the configured table. */
  description?: string;
  /** Exactly one member is set. */
  tableReference: TableReference;
  /** Type of the Configured Table DataSource, example: Glue, Snowflake, Athena, Databricks */
  tableType?: TableType;
  /** The time the configured table was created. */
  createTime: string;
  /** The time the configured table was last updated */
  updateTime: string;
  /**
   * The types of analysis rules associated with this configured table. Currently, only one analysis
   * rule may be associated with a configured table.
   */
  analysisRuleTypes: AnalysisRuleTypeVariantUrhsjb[];
  /**
   * The analysis method for the configured table. DIRECT_QUERY allows SQL queries to be run
   * directly on this table. DIRECT_JOB allows PySpark jobs to be run directly on this table.
   * MULTIPLE allows both SQL queries and PySpark jobs to be run directly on this table.
   */
  analysisMethod: AnalysisMethod;
  /** The columns within the underlying Glue table that can be used within collaborations. */
  allowedColumns: string[];
  /** The selected analysis methods for the configured table. */
  selectedAnalysisMethods?: SelectedAnalysisMethod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableSchema: Schema<ConfiguredTable> = s.object<ConfiguredTable>(
  {
    id: s.string(),
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    tableReference: tableReferenceSchema,
    tableType: s.optional(s.lazy(() => tableTypeSchema)),
    createTime: s.string(),
    updateTime: s.string(),
    analysisRuleTypes: s.array(s.lazy(() => analysisRuleTypeVariantUrhsjbSchema)),
    analysisMethod: analysisMethodSchema,
    allowedColumns: s.array(s.string()),
    selectedAnalysisMethods: s.optional(s.array(s.lazy(() => selectedAnalysisMethodSchema))),
  },
  { additionalProperties: s.json() },
);
