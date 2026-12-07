import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Intended file format of the result. */
export const ResultFormat = {
  Csv: "CSV",
  Parquet: "PARQUET",
} as const;
export type ResultFormat = (typeof ResultFormat)[keyof typeof ResultFormat] | (string & {});

export const resultFormatSchema: EnumSchema<ResultFormat> = s.enumOf<ResultFormat>(ResultFormat);
