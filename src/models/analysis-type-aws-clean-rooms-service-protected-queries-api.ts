import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of analysis for the protected query. The results of the query can be analyzed directly
 * (DIRECT_ANALYSIS) or used as input into additional analyses (ADDITIONAL_ANALYSIS), such as a
 * query that is a seed for a lookalike ML model.
 */
export const AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi = {
  DirectAnalysis: "DIRECT_ANALYSIS",
  AdditionalAnalysis: "ADDITIONAL_ANALYSIS",
} as const;
export type AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi =
  | (typeof AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi)[keyof typeof AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi]
  | (string & {});

export const analysisTypeAwsCleanRoomsServiceProtectedQueriesApiSchema: EnumSchema<AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi> =
  s.enumOf<AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi>(
    AnalysisTypeAwsCleanRoomsServiceProtectedQueriesApi,
  );
