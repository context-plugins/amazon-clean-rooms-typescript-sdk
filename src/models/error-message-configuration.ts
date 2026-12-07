import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorMessageConfiguration = {
  /**
   * The level of detail for error messages returned by the PySpark job. When set to DETAILED, error
   * messages include more information to help troubleshoot issues with your PySpark job. Because
   * this setting may expose sensitive data, it is recommended for development and testing
   * environments.
   *
   * @default "DETAILED"
   */
  type?: "DETAILED";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorMessageConfigurationSchema: Schema<ErrorMessageConfiguration> =
  s.object<ErrorMessageConfiguration>(
    {
      type: s.defaulted(s.literal("DETAILED"), "DETAILED"),
    },
    { additionalProperties: s.json() },
  );
