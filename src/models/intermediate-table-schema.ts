import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnSchema, type Column } from "./column.js";

export type IntermediateTableSchema = {
  /** The list of columns in the intermediate table schema. */
  columns: Column[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableSchemaSchema: Schema<IntermediateTableSchema> =
  s.object<IntermediateTableSchema>(
    {
      columns: s.array(s.lazy(() => columnSchema)),
    },
    { additionalProperties: s.json() },
  );
