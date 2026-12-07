import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobS3OutputConfigurationInputSchema,
  type ProtectedJobS3OutputConfigurationInput,
} from "./protected-job-s3-output-configuration-input.js";

/** Exactly one member is set. */
export type MembershipProtectedJobOutputConfiguration = {
  s3?: ProtectedJobS3OutputConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipProtectedJobOutputConfigurationSchema: Schema<MembershipProtectedJobOutputConfiguration> =
  s.object<MembershipProtectedJobOutputConfiguration>(
    {
      s3: s.optional(s.lazy(() => protectedJobS3OutputConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
