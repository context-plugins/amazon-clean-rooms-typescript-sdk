import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisMethodConfiguredTableSummarySchema,
  type AnalysisMethodConfiguredTableSummary,
} from "./analysis-method-configured-table-summary.js";
import {
  analysisRuleTypeVariantUrhsjbSchema,
  type AnalysisRuleTypeVariantUrhsjb,
} from "./analysis-rule-type-variant-urhsjb.js";
import { selectedAnalysisMethodSchema, type SelectedAnalysisMethod } from "./selected-analysis-method.js";
import { tableTypeSchema, type TableType } from "./table-type.js";

export type ConfiguredTableSummary = {
  /** The unique ID of the configured table. */
  id: string;
  /** The unique ARN of the configured table. */
  arn: string;
  /** The name of the configured table. */
  name: string;
  /** Type of the Configured Table DataSource, example: Glue, Snowflake, Athena, Databricks */
  tableType?: TableType;
  /** The time the configured table was created. */
  createTime: string;
  /** The time the configured table was last updated. */
  updateTime: string;
  /** The types of analysis rules associated with this configured table. */
  analysisRuleTypes: AnalysisRuleTypeVariantUrhsjb[];
  /**
   * The analysis method for the configured tables. DIRECT_QUERY allows SQL queries to be run
   * directly on this table. DIRECT_JOB allows PySpark jobs to be run directly on this table.
   * MULTIPLE allows both SQL queries and PySpark jobs to be run directly on this table.
   */
  analysisMethod: AnalysisMethodConfiguredTableSummary;
  /** The selected analysis methods for the configured table summary. */
  selectedAnalysisMethods?: SelectedAnalysisMethod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableSummarySchema: Schema<ConfiguredTableSummary> = s.object<ConfiguredTableSummary>(
  {
    id: s.string(),
    arn: s.string(),
    name: s.string(),
    tableType: s.optional(s.lazy(() => tableTypeSchema)),
    createTime: s.string(),
    updateTime: s.string(),
    analysisRuleTypes: s.array(s.lazy(() => analysisRuleTypeVariantUrhsjbSchema)),
    analysisMethod: analysisMethodConfiguredTableSummarySchema,
    selectedAnalysisMethods: s.optional(s.array(s.lazy(() => selectedAnalysisMethodSchema))),
  },
  { additionalProperties: s.json() },
);
