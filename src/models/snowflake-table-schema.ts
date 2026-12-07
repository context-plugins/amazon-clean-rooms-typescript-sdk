import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snowflakeTableSchemaV1Schema, type SnowflakeTableSchemaV1 } from "./snowflake-table-schema-v1.js";

/** Exactly one member is set. */
export type SnowflakeTableSchema = {
  /** The schema of a Snowflake table. */
  v1?: SnowflakeTableSchemaV1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeTableSchemaSchema: Schema<SnowflakeTableSchema> = s.object<SnowflakeTableSchema>(
  {
    v1: s.optional(s.array(s.lazy(() => snowflakeTableSchemaV1Schema))),
  },
  { additionalProperties: s.json() },
);
