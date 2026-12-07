import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfiguredTableAssociationSchemaTypeProperties = {
  /** The unique identifier of the configured table association. */
  configuredTableAssociationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAssociationSchemaTypePropertiesSchema: Schema<ConfiguredTableAssociationSchemaTypeProperties> =
  s.object<ConfiguredTableAssociationSchemaTypeProperties>(
    {
      configuredTableAssociationId: s.string(),
    },
    { additionalProperties: s.json() },
  );
