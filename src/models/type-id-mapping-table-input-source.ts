import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the input source of the ID mapping table. */
export const TypeIdMappingTableInputSource = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type TypeIdMappingTableInputSource =
  | (typeof TypeIdMappingTableInputSource)[keyof typeof TypeIdMappingTableInputSource]
  | (string & {});

export const typeIdMappingTableInputSourceSchema: EnumSchema<TypeIdMappingTableInputSource> =
  s.enumOf<TypeIdMappingTableInputSource>(TypeIdMappingTableInputSource);
