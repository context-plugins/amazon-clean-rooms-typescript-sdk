import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobMemberOutputConfigurationOutputSchema,
  type ProtectedJobMemberOutputConfigurationOutput,
} from "./protected-job-member-output-configuration-output.js";
import {
  protectedJobS3OutputConfigurationOutputSchema,
  type ProtectedJobS3OutputConfigurationOutput,
} from "./protected-job-s3-output-configuration-output.js";

/** Exactly one member is set. */
export type ProtectedJobOutputConfigurationOutput = {
  s3?: ProtectedJobS3OutputConfigurationOutput;
  member?: ProtectedJobMemberOutputConfigurationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobOutputConfigurationOutputSchema: Schema<ProtectedJobOutputConfigurationOutput> =
  s.object<ProtectedJobOutputConfigurationOutput>(
    {
      s3: s.optional(s.lazy(() => protectedJobS3OutputConfigurationOutputSchema)),
      member: s.optional(s.lazy(() => protectedJobMemberOutputConfigurationOutputSchema)),
    },
    { additionalProperties: s.json() },
  );
