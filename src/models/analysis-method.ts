import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The analysis method for the configured table. DIRECT_QUERY allows SQL queries to be run directly
 * on this table. DIRECT_JOB allows PySpark jobs to be run directly on this table. MULTIPLE allows
 * both SQL queries and PySpark jobs to be run directly on this table.
 */
export const AnalysisMethod = {
  DirectQuery: "DIRECT_QUERY",
  DirectJob: "DIRECT_JOB",
  Multiple: "MULTIPLE",
} as const;
export type AnalysisMethod = (typeof AnalysisMethod)[keyof typeof AnalysisMethod] | (string & {});

export const analysisMethodSchema: EnumSchema<AnalysisMethod> = s.enumOf<AnalysisMethod>(AnalysisMethod);
