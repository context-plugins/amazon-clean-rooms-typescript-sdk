import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intermediateTableSchema, type IntermediateTable } from "./intermediate-table.js";

export type CreateIntermediateTableOutput = {
  intermediateTable: IntermediateTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIntermediateTableOutputSchema: Schema<CreateIntermediateTableOutput> =
  s.object<CreateIntermediateTableOutput>(
    {
      intermediateTable: intermediateTableSchema,
    },
    { additionalProperties: s.json() },
  );
