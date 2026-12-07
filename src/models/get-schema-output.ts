import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaModelSchema, type SchemaModel } from "./schema-model.js";

export type GetSchemaOutput = {
  schema: SchemaModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSchemaOutputSchema: Schema<GetSchemaOutput> = s.object<GetSchemaOutput>(
  {
    schema: schemaModelSchema,
  },
  { additionalProperties: s.json() },
);
