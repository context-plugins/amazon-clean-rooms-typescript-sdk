import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedQueryOutputSchema, type ProtectedQueryOutput } from "./protected-query-output.js";

export type ProtectedQueryResult = {
  /** Exactly one member is set. */
  output: ProtectedQueryOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryResultSchema: Schema<ProtectedQueryResult> = s.object<ProtectedQueryResult>(
  {
    output: protectedQueryOutputSchema,
  },
  { additionalProperties: s.json() },
);
