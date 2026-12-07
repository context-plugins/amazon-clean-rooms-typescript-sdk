import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of configured table analysis rule. */
export const TypeConfiguredTableAnalysisRule = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
} as const;
export type TypeConfiguredTableAnalysisRule =
  | (typeof TypeConfiguredTableAnalysisRule)[keyof typeof TypeConfiguredTableAnalysisRule]
  | (string & {});

export const typeConfiguredTableAnalysisRuleSchema: EnumSchema<TypeConfiguredTableAnalysisRule> =
  s.enumOf<TypeConfiguredTableAnalysisRule>(TypeConfiguredTableAnalysisRule);
