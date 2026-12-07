import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedJobParameters = {
  /** The ARN of the analysis template. */
  analysisTemplateArn: string;
  /**
   * Runtime configuration values passed to the PySpark analysis script. Parameter names and types
   * must match those defined in the analysis template.
   */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobParametersSchema: Schema<ProtectedJobParameters> = s.object<ProtectedJobParameters>(
  {
    analysisTemplateArn: s.string(),
    parameters: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
