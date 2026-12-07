import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The analysis method for the configured tables. DIRECT_QUERY allows SQL queries to be run directly
 * on this table. DIRECT_JOB allows PySpark jobs to be run directly on this table. MULTIPLE allows
 * both SQL queries and PySpark jobs to be run directly on this table.
 */
export const AnalysisMethodConfiguredTableSummary = {
  DirectQuery: "DIRECT_QUERY",
  DirectJob: "DIRECT_JOB",
  Multiple: "MULTIPLE",
} as const;
export type AnalysisMethodConfiguredTableSummary =
  | (typeof AnalysisMethodConfiguredTableSummary)[keyof typeof AnalysisMethodConfiguredTableSummary]
  | (string & {});

export const analysisMethodConfiguredTableSummarySchema: EnumSchema<AnalysisMethodConfiguredTableSummary> =
  s.enumOf<AnalysisMethodConfiguredTableSummary>(AnalysisMethodConfiguredTableSummary);
