import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  databricksDeltaSharingConnectionSchema,
  type DatabricksDeltaSharingConnection,
} from "./databricks-delta-sharing-connection.js";

/** Exactly one member is set. */
export type DatabricksConnectionType = {
  deltaSharing?: DatabricksDeltaSharingConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databricksConnectionTypeSchema: Schema<DatabricksConnectionType> =
  s.object<DatabricksConnectionType>(
    {
      deltaSharing: s.optional(s.lazy(() => databricksDeltaSharingConnectionSchema)),
    },
    { additionalProperties: s.json() },
  );
