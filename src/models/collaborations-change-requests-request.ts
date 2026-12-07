import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeInputSchema, type ChangeInput } from "./change-input.js";

export type CollaborationsChangeRequestsRequest = {
  /**
   * The list of changes to apply to the collaboration. Each change specifies the type of
   * modification and the details of what should be changed.
   */
  changes: ChangeInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationsChangeRequestsRequestSchema: Schema<CollaborationsChangeRequestsRequest> =
  s.object<CollaborationsChangeRequestsRequest>(
    {
      changes: s.array(s.lazy(() => changeInputSchema)),
    },
    { additionalProperties: s.json() },
  );
