import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collaborationSchema, type Collaboration } from "./collaboration.js";

export type CreateCollaborationOutput = {
  collaboration: Collaboration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCollaborationOutputSchema: Schema<CreateCollaborationOutput> =
  s.object<CreateCollaborationOutput>(
    {
      collaboration: collaborationSchema,
    },
    { additionalProperties: s.json() },
  );
