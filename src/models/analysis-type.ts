import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of analysis that can be performed on the schema. A schema can have an analysisType of
 * DIRECT_ANALYSIS, ADDITIONAL_ANALYSIS_FOR_AUDIENCE_GENERATION, or both.
 */
export const AnalysisType = {
  DirectAnalysis: "DIRECT_ANALYSIS",
  AdditionalAnalysis: "ADDITIONAL_ANALYSIS",
} as const;
export type AnalysisType = (typeof AnalysisType)[keyof typeof AnalysisType] | (string & {});

export const analysisTypeSchema: EnumSchema<AnalysisType> = s.enumOf<AnalysisType>(AnalysisType);
