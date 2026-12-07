import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { athenaTableReferenceSchema, type AthenaTableReference } from "./athena-table-reference.js";
import {
  databricksTableReferenceSchema,
  type DatabricksTableReference,
} from "./databricks-table-reference.js";
import { glueTableReferenceSchema, type GlueTableReference } from "./glue-table-reference.js";
import { snowflakeTableReferenceSchema, type SnowflakeTableReference } from "./snowflake-table-reference.js";

/** Exactly one member is set. */
export type TableReference = {
  glue?: GlueTableReference;
  snowflake?: SnowflakeTableReference;
  athena?: AthenaTableReference;
  databricks?: DatabricksTableReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableReferenceSchema: Schema<TableReference> = s.object<TableReference>(
  {
    glue: s.optional(s.lazy(() => glueTableReferenceSchema)),
    snowflake: s.optional(s.lazy(() => snowflakeTableReferenceSchema)),
    athena: s.optional(s.lazy(() => athenaTableReferenceSchema)),
    databricks: s.optional(s.lazy(() => databricksTableReferenceSchema)),
  },
  { additionalProperties: s.json() },
);
