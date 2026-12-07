import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeGetSchemaAnalysisRule = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type TypeGetSchemaAnalysisRule =
  | (typeof TypeGetSchemaAnalysisRule)[keyof typeof TypeGetSchemaAnalysisRule]
  | (string & {});

export const typeGetSchemaAnalysisRuleSchema: EnumSchema<TypeGetSchemaAnalysisRule> =
  s.enumOf<TypeGetSchemaAnalysisRule>(TypeGetSchemaAnalysisRule);
