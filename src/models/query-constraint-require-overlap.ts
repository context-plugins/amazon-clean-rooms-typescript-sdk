import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryConstraintRequireOverlap = {
  /** The columns that are required to overlap. */
  columns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryConstraintRequireOverlapSchema: Schema<QueryConstraintRequireOverlap> =
  s.object<QueryConstraintRequireOverlap>(
    {
      columns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
