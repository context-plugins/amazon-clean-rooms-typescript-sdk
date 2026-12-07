import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnowflakeTableSchemaV1 = {
  /** The column name. */
  columnName: string;
  /**
   * The column's data type. Supported data types: ARRAY, BIGINT, BOOLEAN, CHAR, DATE, DECIMAL,
   * DOUBLE, DOUBLE PRECISION, FLOAT, FLOAT4, INT, INTEGER, MAP, NUMERIC, NUMBER, REAL, SMALLINT,
   * STRING, TIMESTAMP, TIMESTAMP_LTZ, TIMESTAMP_NTZ, DATETIME, TINYINT, VARCHAR, TEXT, CHARACTER.
   */
  columnType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeTableSchemaV1Schema: Schema<SnowflakeTableSchemaV1> = s.object<SnowflakeTableSchemaV1>(
  {
    columnName: s.string(),
    columnType: s.string(),
  },
  { additionalProperties: s.json() },
);
