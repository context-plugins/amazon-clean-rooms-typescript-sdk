import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intermediateTableSchema, type IntermediateTable } from "./intermediate-table.js";

export type GetIntermediateTableOutput = {
  intermediateTable: IntermediateTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIntermediateTableOutputSchema: Schema<GetIntermediateTableOutput> =
  s.object<GetIntermediateTableOutput>(
    {
      intermediateTable: intermediateTableSchema,
    },
    { additionalProperties: s.json() },
  );
