import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobOutputConfigurationInputSchema,
  type ProtectedJobOutputConfigurationInput,
} from "./protected-job-output-configuration-input.js";

export type ProtectedJobResultConfigurationInput = {
  /** Exactly one member is set. */
  outputConfiguration: ProtectedJobOutputConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobResultConfigurationInputSchema: Schema<ProtectedJobResultConfigurationInput> =
  s.object<ProtectedJobResultConfigurationInput>(
    {
      outputConfiguration: protectedJobOutputConfigurationInputSchema,
    },
    { additionalProperties: s.json() },
  );
