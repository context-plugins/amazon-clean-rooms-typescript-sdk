import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of analysis rule. */
export const Type = {
  Aggregation: "AGGREGATION",
  List: "LIST",
  Custom: "CUSTOM",
  IdMappingTable: "ID_MAPPING_TABLE",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
