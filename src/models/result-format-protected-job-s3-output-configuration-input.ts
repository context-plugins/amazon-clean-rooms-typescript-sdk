import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The file format of the protected job results. If you don't specify a format, results are written
 * as CSV.
 */
export const ResultFormatProtectedJobS3OutputConfigurationInput = {
  Csv: "CSV",
  Parquet: "PARQUET",
} as const;
export type ResultFormatProtectedJobS3OutputConfigurationInput =
  | (typeof ResultFormatProtectedJobS3OutputConfigurationInput)[keyof typeof ResultFormatProtectedJobS3OutputConfigurationInput]
  | (string & {});

export const resultFormatProtectedJobS3OutputConfigurationInputSchema: EnumSchema<ResultFormatProtectedJobS3OutputConfigurationInput> =
  s.enumOf<ResultFormatProtectedJobS3OutputConfigurationInput>(
    ResultFormatProtectedJobS3OutputConfigurationInput,
  );
