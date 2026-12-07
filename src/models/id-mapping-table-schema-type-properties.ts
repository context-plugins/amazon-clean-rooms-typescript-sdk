import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingTableInputSourceAwsCleanRoomsServiceOperationsApiSchema,
  type IdMappingTableInputSourceAwsCleanRoomsServiceOperationsApi,
} from "./id-mapping-table-input-source-aws-clean-rooms-service-operations-api.js";

export type IdMappingTableSchemaTypeProperties = {
  /** Defines which ID namespace associations are used to create the ID mapping table. */
  idMappingTableInputSource: IdMappingTableInputSourceAwsCleanRoomsServiceOperationsApi[];
  /** The unique identifier of the ID mapping table. */
  idMappingTableId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingTableSchemaTypePropertiesSchema: Schema<IdMappingTableSchemaTypeProperties> =
  s.object<IdMappingTableSchemaTypeProperties>(
    {
      idMappingTableInputSource: s.array(
        s.lazy(() => idMappingTableInputSourceAwsCleanRoomsServiceOperationsApiSchema),
      ),
      idMappingTableId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
