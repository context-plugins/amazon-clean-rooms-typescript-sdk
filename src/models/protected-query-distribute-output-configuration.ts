import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedQueryDistributeOutputConfigurationLocationSchema,
  type ProtectedQueryDistributeOutputConfigurationLocation,
} from "./protected-query-distribute-output-configuration-location.js";

export type ProtectedQueryDistributeOutputConfiguration = {
  /**
   * A list of locations where you want to distribute the protected query results. Each location
   * must specify either an S3 destination or a collaboration member destination. You can't specify
   * more than one S3 location. You can't specify the query runner's account as a member location.
   * You must include either an S3 or member output configuration for each location, but not both.
   */
  locations: ProtectedQueryDistributeOutputConfigurationLocation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryDistributeOutputConfigurationSchema: Schema<ProtectedQueryDistributeOutputConfiguration> =
  s.object<ProtectedQueryDistributeOutputConfiguration>(
    {
      locations: s.array(s.lazy(() => protectedQueryDistributeOutputConfigurationLocationSchema)),
    },
    { additionalProperties: s.json() },
  );
