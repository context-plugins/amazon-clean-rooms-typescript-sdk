import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of schema object. */
export const TypeSchemaSummary = {
  Table: "TABLE",
  IdMappingTable: "ID_MAPPING_TABLE",
  IntermediateTable: "INTERMEDIATE_TABLE",
} as const;
export type TypeSchemaSummary = (typeof TypeSchemaSummary)[keyof typeof TypeSchemaSummary] | (string & {});

export const typeSchemaSummarySchema: EnumSchema<TypeSchemaSummary> =
  s.enumOf<TypeSchemaSummary>(TypeSchemaSummary);
