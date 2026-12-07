import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedQueryOutputConfigurationSchema,
  type ProtectedQueryOutputConfiguration,
} from "./protected-query-output-configuration.js";

export type ProtectedQueryResultConfiguration = {
  /** Exactly one member is set. */
  outputConfiguration: ProtectedQueryOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryResultConfigurationSchema: Schema<ProtectedQueryResultConfiguration> =
  s.object<ProtectedQueryResultConfiguration>(
    {
      outputConfiguration: protectedQueryOutputConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
