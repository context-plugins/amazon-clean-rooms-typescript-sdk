import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The analysis rule type. */
export const TypeBatchGetSchemaAnalysisRuleError = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type TypeBatchGetSchemaAnalysisRuleError =
  | (typeof TypeBatchGetSchemaAnalysisRuleError)[keyof typeof TypeBatchGetSchemaAnalysisRuleError]
  | (string & {});

export const typeBatchGetSchemaAnalysisRuleErrorSchema: EnumSchema<TypeBatchGetSchemaAnalysisRuleError> =
  s.enumOf<TypeBatchGetSchemaAnalysisRuleError>(TypeBatchGetSchemaAnalysisRuleError);
