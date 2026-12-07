import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The analysis rule type for which the schema status has been evaluated. */
export const AnalysisRuleTypeSchemaStatusDetail = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type AnalysisRuleTypeSchemaStatusDetail =
  | (typeof AnalysisRuleTypeSchemaStatusDetail)[keyof typeof AnalysisRuleTypeSchemaStatusDetail]
  | (string & {});

export const analysisRuleTypeSchemaStatusDetailSchema: EnumSchema<AnalysisRuleTypeSchemaStatusDetail> =
  s.enumOf<AnalysisRuleTypeSchemaStatusDetail>(AnalysisRuleTypeSchemaStatusDetail);
