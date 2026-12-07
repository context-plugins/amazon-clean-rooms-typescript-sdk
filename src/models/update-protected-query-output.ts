import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedQuerySchema, type ProtectedQuery } from "./protected-query.js";

export type UpdateProtectedQueryOutput = {
  protectedQuery: ProtectedQuery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProtectedQueryOutputSchema: Schema<UpdateProtectedQueryOutput> =
  s.object<UpdateProtectedQueryOutput>(
    {
      protectedQuery: protectedQuerySchema,
    },
    { additionalProperties: s.json() },
  );
