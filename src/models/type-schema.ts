import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of schema. */
export const TypeSchema = {
  Table: "TABLE",
  IdMappingTable: "ID_MAPPING_TABLE",
  IntermediateTable: "INTERMEDIATE_TABLE",
} as const;
export type TypeSchema = (typeof TypeSchema)[keyof typeof TypeSchema] | (string & {});

export const typeSchemaSchema: EnumSchema<TypeSchema> = s.enumOf<TypeSchema>(TypeSchema);
