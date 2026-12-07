import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollaborationsBatchSchemaRequest = {
  /** The names for the schema objects to retrieve. */
  names: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationsBatchSchemaRequestSchema: Schema<CollaborationsBatchSchemaRequest> =
  s.object<CollaborationsBatchSchemaRequest>(
    {
      names: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
