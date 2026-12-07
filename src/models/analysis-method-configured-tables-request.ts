import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The analysis method allowed for the configured tables. DIRECT_QUERY allows SQL queries to be run
 * directly on this table. DIRECT_JOB allows PySpark jobs to be run directly on this table. MULTIPLE
 * allows both SQL queries and PySpark jobs to be run directly on this table.
 */
export const AnalysisMethodConfiguredTablesRequest = {
  DirectQuery: "DIRECT_QUERY",
  DirectJob: "DIRECT_JOB",
  Multiple: "MULTIPLE",
} as const;
export type AnalysisMethodConfiguredTablesRequest =
  | (typeof AnalysisMethodConfiguredTablesRequest)[keyof typeof AnalysisMethodConfiguredTablesRequest]
  | (string & {});

export const analysisMethodConfiguredTablesRequestSchema: EnumSchema<AnalysisMethodConfiguredTablesRequest> =
  s.enumOf<AnalysisMethodConfiguredTablesRequest>(AnalysisMethodConfiguredTablesRequest);
