import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of analysis rule schema that you are requesting. */
export const TypeSchemaAnalysisRuleRequest = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type TypeSchemaAnalysisRuleRequest =
  | (typeof TypeSchemaAnalysisRuleRequest)[keyof typeof TypeSchemaAnalysisRuleRequest]
  | (string & {});

export const typeSchemaAnalysisRuleRequestSchema: EnumSchema<TypeSchemaAnalysisRuleRequest> =
  s.enumOf<TypeSchemaAnalysisRuleRequest>(TypeSchemaAnalysisRuleRequest);
