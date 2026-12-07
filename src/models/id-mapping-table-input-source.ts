import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsCleanRoomsServiceIdmappingtablesApiSchema,
  type TypeAwsCleanRoomsServiceIdmappingtablesApi,
} from "./type-aws-clean-rooms-service-idmappingtables-api.js";

export type IdMappingTableInputSource = {
  /** The unique identifier of the ID namespace association. */
  idNamespaceAssociationId: string;
  /** The type of the input source of the ID mapping table. */
  type: TypeAwsCleanRoomsServiceIdmappingtablesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingTableInputSourceSchema: Schema<IdMappingTableInputSource> =
  s.object<IdMappingTableInputSource>(
    {
      idNamespaceAssociationId: s.string(),
      type: typeAwsCleanRoomsServiceIdmappingtablesApiSchema,
    },
    { additionalProperties: s.json() },
  );
