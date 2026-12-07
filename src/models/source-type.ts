import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the source table. */
export const SourceType = {
  Table: "TABLE",
  IntermediateTable: "INTERMEDIATE_TABLE",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type SourceType = (typeof SourceType)[keyof typeof SourceType] | (string & {});

export const sourceTypeSchema: EnumSchema<SourceType> = s.enumOf<SourceType>(SourceType);
