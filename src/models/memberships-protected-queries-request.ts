import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsProtectedQueriesRequest = {
  /**
   * The target status of a query. Used to update the execution status of a currently running query.
   */
  targetStatus: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsProtectedQueriesRequestSchema: Schema<MembershipsProtectedQueriesRequest> =
  s.object<MembershipsProtectedQueriesRequest>(
    {
      targetStatus: s.string(),
    },
    { additionalProperties: s.json() },
  );
