import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intermediateTableColumnSchema, type IntermediateTableColumn } from "./intermediate-table-column.js";

export type MembershipsIntermediateTablesRequestUpdateIntermediateTable = {
  /** A new description for the intermediate table. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the customer-managed KMS key to use for encrypting future
   * population data.
   */
  kmsKeyArn?: string;
  /**
   * The list of columns with updated type definitions. Only the type of existing columns can be
   * updated.
   */
  columns?: IntermediateTableColumn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIntermediateTablesRequestUpdateIntermediateTableSchema: Schema<MembershipsIntermediateTablesRequestUpdateIntermediateTable> =
  s.object<MembershipsIntermediateTablesRequestUpdateIntermediateTable>(
    {
      description: s.optional(s.string()),
      kmsKeyArn: s.optional(s.string()),
      columns: s.optional(s.array(s.lazy(() => intermediateTableColumnSchema))),
    },
    { additionalProperties: s.json() },
  );
