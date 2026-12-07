import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intermediateTableSchema, type IntermediateTable } from "./intermediate-table.js";

export type UpdateIntermediateTableOutput = {
  intermediateTable: IntermediateTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIntermediateTableOutputSchema: Schema<UpdateIntermediateTableOutput> =
  s.object<UpdateIntermediateTableOutput>(
    {
      intermediateTable: intermediateTableSchema,
    },
    { additionalProperties: s.json() },
  );
