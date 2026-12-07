import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobMemberOutputConfigurationInputSchema,
  type ProtectedJobMemberOutputConfigurationInput,
} from "./protected-job-member-output-configuration-input.js";

/** Exactly one member is set. */
export type ProtectedJobOutputConfigurationInput = {
  member?: ProtectedJobMemberOutputConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobOutputConfigurationInputSchema: Schema<ProtectedJobOutputConfigurationInput> =
  s.object<ProtectedJobOutputConfigurationInput>(
    {
      member: s.optional(s.lazy(() => protectedJobMemberOutputConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
