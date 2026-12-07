import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedQuerySchema, type ProtectedQuery } from "./protected-query.js";

export type GetProtectedQueryOutput = {
  protectedQuery: ProtectedQuery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getProtectedQueryOutputSchema: Schema<GetProtectedQueryOutput> =
  s.object<GetProtectedQueryOutput>(
    {
      protectedQuery: protectedQuerySchema,
    },
    { additionalProperties: s.json() },
  );
