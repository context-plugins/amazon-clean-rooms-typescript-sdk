import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AnalysisRuleTypeVariantUrhsjb = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
} as const;
export type AnalysisRuleTypeVariantUrhsjb =
  | (typeof AnalysisRuleTypeVariantUrhsjb)[keyof typeof AnalysisRuleTypeVariantUrhsjb]
  | (string & {});

export const analysisRuleTypeVariantUrhsjbSchema: EnumSchema<AnalysisRuleTypeVariantUrhsjb> =
  s.enumOf<AnalysisRuleTypeVariantUrhsjb>(AnalysisRuleTypeVariantUrhsjb);
