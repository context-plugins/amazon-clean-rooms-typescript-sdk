import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedQueryS3OutputConfigurationSchema,
  type ProtectedQueryS3OutputConfiguration,
} from "./protected-query-s3-output-configuration.js";

/** Exactly one member is set. */
export type MembershipProtectedQueryOutputConfiguration = {
  s3?: ProtectedQueryS3OutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipProtectedQueryOutputConfigurationSchema: Schema<MembershipProtectedQueryOutputConfiguration> =
  s.object<MembershipProtectedQueryOutputConfiguration>(
    {
      s3: s.optional(s.lazy(() => protectedQueryS3OutputConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
