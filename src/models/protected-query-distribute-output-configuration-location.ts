import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedQueryMemberOutputConfigurationSchema,
  type ProtectedQueryMemberOutputConfiguration,
} from "./protected-query-member-output-configuration.js";
import {
  protectedQueryS3OutputConfigurationSchema,
  type ProtectedQueryS3OutputConfiguration,
} from "./protected-query-s3-output-configuration.js";

/** Exactly one member is set. */
export type ProtectedQueryDistributeOutputConfigurationLocation = {
  s3?: ProtectedQueryS3OutputConfiguration;
  member?: ProtectedQueryMemberOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryDistributeOutputConfigurationLocationSchema: Schema<ProtectedQueryDistributeOutputConfigurationLocation> =
  s.object<ProtectedQueryDistributeOutputConfigurationLocation>(
    {
      s3: s.optional(s.lazy(() => protectedQueryS3OutputConfigurationSchema)),
      member: s.optional(s.lazy(() => protectedQueryMemberOutputConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
