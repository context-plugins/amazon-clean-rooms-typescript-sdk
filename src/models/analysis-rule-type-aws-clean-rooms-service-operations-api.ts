import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi =
  | (typeof AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi)[keyof typeof AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi]
  | (string & {});

export const analysisRuleTypeAwsCleanRoomsServiceOperationsApiSchema: EnumSchema<AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi> =
  s.enumOf<AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi>(
    AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi,
  );
