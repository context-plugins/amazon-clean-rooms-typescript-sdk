import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of parameter. */
export const TypeAwsCleanRoomsServiceAnalysistemplatesApi = {
  Smallint: "SMALLINT",
  Integer: "INTEGER",
  Bigint: "BIGINT",
  Decimal: "DECIMAL",
  Real: "REAL",
  DoublePrecision: "DOUBLE_PRECISION",
  Boolean: "BOOLEAN",
  Char: "CHAR",
  Varchar: "VARCHAR",
  Date: "DATE",
  Timestamp: "TIMESTAMP",
  Timestamptz: "TIMESTAMPTZ",
  Time: "TIME",
  Timetz: "TIMETZ",
  Varbyte: "VARBYTE",
  Binary: "BINARY",
  Byte: "BYTE",
  Character: "CHARACTER",
  Double: "DOUBLE",
  Float: "FLOAT",
  Int: "INT",
  Long: "LONG",
  Numeric: "NUMERIC",
  Short: "SHORT",
  String: "STRING",
  TimestampLtz: "TIMESTAMP_LTZ",
  TimestampNtz: "TIMESTAMP_NTZ",
  Tinyint: "TINYINT",
} as const;
export type TypeAwsCleanRoomsServiceAnalysistemplatesApi =
  | (typeof TypeAwsCleanRoomsServiceAnalysistemplatesApi)[keyof typeof TypeAwsCleanRoomsServiceAnalysistemplatesApi]
  | (string & {});

export const typeAwsCleanRoomsServiceAnalysistemplatesApiSchema: EnumSchema<TypeAwsCleanRoomsServiceAnalysistemplatesApi> =
  s.enumOf<TypeAwsCleanRoomsServiceAnalysistemplatesApi>(TypeAwsCleanRoomsServiceAnalysistemplatesApi);
