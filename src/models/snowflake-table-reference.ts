import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snowflakeTableSchemaSchema, type SnowflakeTableSchema } from "./snowflake-table-schema.js";

export type SnowflakeTableReference = {
  /** The secret ARN of the Snowflake table reference. */
  secretArn: string;
  /** The account identifier for the Snowflake table reference. */
  accountIdentifier: string;
  /** The name of the database the Snowflake table belongs to. */
  databaseName: string;
  /** The name of the Snowflake table. */
  tableName: string;
  /** The schema name of the Snowflake table reference. */
  schemaName: string;
  /** Exactly one member is set. */
  tableSchema: SnowflakeTableSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeTableReferenceSchema: Schema<SnowflakeTableReference> =
  s.object<SnowflakeTableReference>(
    {
      secretArn: s.string(),
      accountIdentifier: s.string(),
      databaseName: s.string(),
      tableName: s.string(),
      schemaName: s.string(),
      tableSchema: snowflakeTableSchemaSchema,
    },
    { additionalProperties: s.json() },
  );
