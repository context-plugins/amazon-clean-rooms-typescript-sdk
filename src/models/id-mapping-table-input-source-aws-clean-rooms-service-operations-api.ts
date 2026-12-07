import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeIdMappingTableInputSourceSchema,
  type TypeIdMappingTableInputSource,
} from "./type-id-mapping-table-input-source.js";

export type IdMappingTableInputSourceAwsCleanRoomsServiceOperationsApi = {
  /** The unique identifier of the ID namespace association. */
  idNamespaceAssociationId: string;
  /** The type of the input source of the ID mapping table. */
  type: TypeIdMappingTableInputSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingTableInputSourceAwsCleanRoomsServiceOperationsApiSchema: Schema<IdMappingTableInputSourceAwsCleanRoomsServiceOperationsApi> =
  s.object<IdMappingTableInputSourceAwsCleanRoomsServiceOperationsApi>(
    {
      idNamespaceAssociationId: s.string(),
      type: typeIdMappingTableInputSourceSchema,
    },
    { additionalProperties: s.json() },
  );
