import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoApprovedChangeTypeSchema, type AutoApprovedChangeType } from "./auto-approved-change-type.js";

export type CollaborationChangeSpecification = {
  /**
   * Defines requested updates to properties of the collaboration. Currently, this only supports
   * modifying which change types are auto-approved for the collaboration.
   */
  autoApprovedChangeTypes?: AutoApprovedChangeType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationChangeSpecificationSchema: Schema<CollaborationChangeSpecification> =
  s.object<CollaborationChangeSpecification>(
    {
      autoApprovedChangeTypes: s.optional(s.array(s.lazy(() => autoApprovedChangeTypeSchema))),
    },
    { additionalProperties: s.json() },
  );
