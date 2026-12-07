import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collaborationSchema, type Collaboration } from "./collaboration.js";

export type UpdateCollaborationOutput = {
  collaboration: Collaboration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCollaborationOutputSchema: Schema<UpdateCollaborationOutput> =
  s.object<UpdateCollaborationOutput>(
    {
      collaboration: collaborationSchema,
    },
    { additionalProperties: s.json() },
  );
