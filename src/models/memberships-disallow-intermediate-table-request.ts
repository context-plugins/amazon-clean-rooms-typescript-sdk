import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsDisallowIntermediateTableRequest = {
  /** The name of the intermediate table to disallow. */
  intermediateTableName: string;
  /**
   * Specifies whether to cascade the disallow action to descendant intermediate tables. Default is
   * true.
   */
  includeDescendants?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsDisallowIntermediateTableRequestSchema: Schema<MembershipsDisallowIntermediateTableRequest> =
  s.object<MembershipsDisallowIntermediateTableRequest>(
    {
      intermediateTableName: s.string(),
      includeDescendants: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
