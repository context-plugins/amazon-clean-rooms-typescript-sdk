import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the analysis template. */
export const Format = {
  Sql: "SQL",
  Pyspark10: "PYSPARK_1_0",
  Pyspark20: "PYSPARK_2_0",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
