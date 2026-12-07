import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the Configured Table DataSource, example: Glue, Snowflake, Athena, Databricks */
export const TableType = {
  Glue: "GLUE",
  Snowflake: "SNOWFLAKE",
  Athena: "ATHENA",
  Databricks: "DATABRICKS",
} as const;
export type TableType = (typeof TableType)[keyof typeof TableType] | (string & {});

export const tableTypeSchema: EnumSchema<TableType> = s.enumOf<TableType>(TableType);
