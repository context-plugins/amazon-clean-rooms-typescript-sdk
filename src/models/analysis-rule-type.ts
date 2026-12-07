import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of analysis rule. */
export const AnalysisRuleType = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
} as const;
export type AnalysisRuleType = (typeof AnalysisRuleType)[keyof typeof AnalysisRuleType] | (string & {});

export const analysisRuleTypeSchema: EnumSchema<AnalysisRuleType> =
  s.enumOf<AnalysisRuleType>(AnalysisRuleType);
