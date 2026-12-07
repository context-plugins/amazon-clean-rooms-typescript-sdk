import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idMappingTableSchema, type IdMappingTable } from "./id-mapping-table.js";

export type GetIdMappingTableOutput = {
  idMappingTable: IdMappingTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdMappingTableOutputSchema: Schema<GetIdMappingTableOutput> =
  s.object<GetIdMappingTableOutput>(
    {
      idMappingTable: idMappingTableSchema,
    },
    { additionalProperties: s.json() },
  );
