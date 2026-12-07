import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationChangeRequestSchema,
  type CollaborationChangeRequest,
} from "./collaboration-change-request.js";

export type UpdateCollaborationChangeRequestOutput = {
  collaborationChangeRequest: CollaborationChangeRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCollaborationChangeRequestOutputSchema: Schema<UpdateCollaborationChangeRequestOutput> =
  s.object<UpdateCollaborationChangeRequestOutput>(
    {
      collaborationChangeRequest: collaborationChangeRequestSchema,
    },
    { additionalProperties: s.json() },
  );
