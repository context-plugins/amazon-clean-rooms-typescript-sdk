import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the configured table association analysis rule. */
export const TypeConfiguredTableAssociationAnalysisRule = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
} as const;
export type TypeConfiguredTableAssociationAnalysisRule =
  | (typeof TypeConfiguredTableAssociationAnalysisRule)[keyof typeof TypeConfiguredTableAssociationAnalysisRule]
  | (string & {});

export const typeConfiguredTableAssociationAnalysisRuleSchema: EnumSchema<TypeConfiguredTableAssociationAnalysisRule> =
  s.enumOf<TypeConfiguredTableAssociationAnalysisRule>(TypeConfiguredTableAssociationAnalysisRule);
