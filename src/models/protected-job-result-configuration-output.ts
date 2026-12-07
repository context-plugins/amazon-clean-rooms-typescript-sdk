import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobOutputConfigurationOutputSchema,
  type ProtectedJobOutputConfigurationOutput,
} from "./protected-job-output-configuration-output.js";

export type ProtectedJobResultConfigurationOutput = {
  /** Exactly one member is set. */
  outputConfiguration: ProtectedJobOutputConfigurationOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobResultConfigurationOutputSchema: Schema<ProtectedJobResultConfigurationOutput> =
  s.object<ProtectedJobResultConfigurationOutput>(
    {
      outputConfiguration: protectedJobOutputConfigurationOutputSchema,
    },
    { additionalProperties: s.json() },
  );
