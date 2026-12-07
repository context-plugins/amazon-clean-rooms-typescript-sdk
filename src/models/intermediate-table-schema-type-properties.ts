import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IntermediateTableSchemaTypeProperties = {
  /** The unique identifier of the intermediate table. */
  intermediateTableId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableSchemaTypePropertiesSchema: Schema<IntermediateTableSchemaTypeProperties> =
  s.object<IntermediateTableSchemaTypeProperties>(
    {
      intermediateTableId: s.string(),
    },
    { additionalProperties: s.json() },
  );
