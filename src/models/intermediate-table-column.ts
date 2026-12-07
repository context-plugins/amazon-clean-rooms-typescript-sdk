import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IntermediateTableColumn = {
  /** The name of the column. */
  name: string;
  /** The data type of the column. */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableColumnSchema: Schema<IntermediateTableColumn> =
  s.object<IntermediateTableColumn>(
    {
      name: s.string(),
      type: s.string(),
    },
    { additionalProperties: s.json() },
  );
