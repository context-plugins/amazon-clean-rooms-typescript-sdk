import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchGetSchemaErrorSchema, type BatchGetSchemaError } from "./batch-get-schema-error.js";
import { schemaModelSchema, type SchemaModel } from "./schema-model.js";

export type BatchGetSchemaOutput = {
  /** The retrieved list of schemas. */
  schemas: SchemaModel[];
  /**
   * Error reasons for schemas that could not be retrieved. One error is returned for every schema
   * that could not be retrieved.
   */
  errors: BatchGetSchemaError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetSchemaOutputSchema: Schema<BatchGetSchemaOutput> = s.object<BatchGetSchemaOutput>(
  {
    schemas: s.array(s.lazy(() => schemaModelSchema)),
    errors: s.array(s.lazy(() => batchGetSchemaErrorSchema)),
  },
  { additionalProperties: s.json() },
);
