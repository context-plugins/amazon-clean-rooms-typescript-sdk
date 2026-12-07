import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of analysis rule. */
export const TypeAnalysisRule = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type TypeAnalysisRule = (typeof TypeAnalysisRule)[keyof typeof TypeAnalysisRule] | (string & {});

export const typeAnalysisRuleSchema: EnumSchema<TypeAnalysisRule> =
  s.enumOf<TypeAnalysisRule>(TypeAnalysisRule);
