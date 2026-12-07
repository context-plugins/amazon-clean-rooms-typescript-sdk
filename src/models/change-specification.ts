import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationChangeSpecificationSchema,
  type CollaborationChangeSpecification,
} from "./collaboration-change-specification.js";
import {
  memberChangeSpecificationSchema,
  type MemberChangeSpecification,
} from "./member-change-specification.js";

/** Exactly one member is set. */
export type ChangeSpecification = {
  member?: MemberChangeSpecification;
  collaboration?: CollaborationChangeSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeSpecificationSchema: Schema<ChangeSpecification> = s.object<ChangeSpecification>(
  {
    member: s.optional(s.lazy(() => memberChangeSpecificationSchema)),
    collaboration: s.optional(s.lazy(() => collaborationChangeSpecificationSchema)),
  },
  { additionalProperties: s.json() },
);
