import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatabricksDeltaSharingConnection = {
  /** The base URL of a Delta Sharing server that hosts shared datasets. */
  deltaShareEndpoint: string;
  /** Name of the Share used for OpenSharing (Delta Sharing) the Databricks Table. */
  shareName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databricksDeltaSharingConnectionSchema: Schema<DatabricksDeltaSharingConnection> =
  s.object<DatabricksDeltaSharingConnection>(
    {
      deltaShareEndpoint: s.string(),
      shareName: s.string(),
    },
    { additionalProperties: s.json() },
  );
