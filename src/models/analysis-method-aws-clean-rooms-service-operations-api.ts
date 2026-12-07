import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The analysis method for the schema. DIRECT_QUERY allows SQL queries to be run directly on this
 * table. DIRECT_JOB allows PySpark jobs to be run directly on this table. MULTIPLE allows both SQL
 * queries and PySpark jobs to be run directly on this table.
 */
export const AnalysisMethodAwsCleanRoomsServiceOperationsApi = {
  DirectQuery: "DIRECT_QUERY",
  DirectJob: "DIRECT_JOB",
  Multiple: "MULTIPLE",
} as const;
export type AnalysisMethodAwsCleanRoomsServiceOperationsApi =
  | (typeof AnalysisMethodAwsCleanRoomsServiceOperationsApi)[keyof typeof AnalysisMethodAwsCleanRoomsServiceOperationsApi]
  | (string & {});

export const analysisMethodAwsCleanRoomsServiceOperationsApiSchema: EnumSchema<AnalysisMethodAwsCleanRoomsServiceOperationsApi> =
  s.enumOf<AnalysisMethodAwsCleanRoomsServiceOperationsApi>(AnalysisMethodAwsCleanRoomsServiceOperationsApi);
