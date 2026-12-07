import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the dependency table. */
export const TypeAwsCleanRoomsServiceIntermediatetablesApi = {
  Table: "TABLE",
  IntermediateTable: "INTERMEDIATE_TABLE",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type TypeAwsCleanRoomsServiceIntermediatetablesApi =
  | (typeof TypeAwsCleanRoomsServiceIntermediatetablesApi)[keyof typeof TypeAwsCleanRoomsServiceIntermediatetablesApi]
  | (string & {});

export const typeAwsCleanRoomsServiceIntermediatetablesApiSchema: EnumSchema<TypeAwsCleanRoomsServiceIntermediatetablesApi> =
  s.enumOf<TypeAwsCleanRoomsServiceIntermediatetablesApi>(TypeAwsCleanRoomsServiceIntermediatetablesApi);
