import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the parent table. */
export const TypeVariantHillsy = {
  Table: "TABLE",
  IntermediateTable: "INTERMEDIATE_TABLE",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type TypeVariantHillsy = (typeof TypeVariantHillsy)[keyof typeof TypeVariantHillsy] | (string & {});

export const typeVariantHillsySchema: EnumSchema<TypeVariantHillsy> =
  s.enumOf<TypeVariantHillsy>(TypeVariantHillsy);
