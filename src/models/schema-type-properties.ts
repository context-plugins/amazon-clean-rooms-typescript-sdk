import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAssociationSchemaTypePropertiesSchema,
  type ConfiguredTableAssociationSchemaTypeProperties,
} from "./configured-table-association-schema-type-properties.js";
import {
  idMappingTableSchemaTypePropertiesSchema,
  type IdMappingTableSchemaTypeProperties,
} from "./id-mapping-table-schema-type-properties.js";
import {
  intermediateTableSchemaTypePropertiesSchema,
  type IntermediateTableSchemaTypeProperties,
} from "./intermediate-table-schema-type-properties.js";

/** Exactly one member is set. */
export type SchemaTypeProperties = {
  idMappingTable?: IdMappingTableSchemaTypeProperties;
  intermediateTable?: IntermediateTableSchemaTypeProperties;
  configuredTableAssociation?: ConfiguredTableAssociationSchemaTypeProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaTypePropertiesSchema: Schema<SchemaTypeProperties> = s.object<SchemaTypeProperties>(
  {
    idMappingTable: s.optional(s.lazy(() => idMappingTableSchemaTypePropertiesSchema)),
    intermediateTable: s.optional(s.lazy(() => intermediateTableSchemaTypePropertiesSchema)),
    configuredTableAssociation: s.optional(
      s.lazy(() => configuredTableAssociationSchemaTypePropertiesSchema),
    ),
  },
  { additionalProperties: s.json() },
);
