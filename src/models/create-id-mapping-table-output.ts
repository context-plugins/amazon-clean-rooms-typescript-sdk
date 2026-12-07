import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idMappingTableSchema, type IdMappingTable } from "./id-mapping-table.js";

export type CreateIdMappingTableOutput = {
  idMappingTable: IdMappingTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIdMappingTableOutputSchema: Schema<CreateIdMappingTableOutput> =
  s.object<CreateIdMappingTableOutput>(
    {
      idMappingTable: idMappingTableSchema,
    },
    { additionalProperties: s.json() },
  );
