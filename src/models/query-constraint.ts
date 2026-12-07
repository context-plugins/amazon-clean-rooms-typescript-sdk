import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryConstraintRequireOverlapSchema,
  type QueryConstraintRequireOverlap,
} from "./query-constraint-require-overlap.js";

/** Exactly one member is set. */
export type QueryConstraint = {
  requireOverlap?: QueryConstraintRequireOverlap;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryConstraintSchema: Schema<QueryConstraint> = s.object<QueryConstraint>(
  {
    requireOverlap: s.optional(s.lazy(() => queryConstraintRequireOverlapSchema)),
  },
  { additionalProperties: s.json() },
);
