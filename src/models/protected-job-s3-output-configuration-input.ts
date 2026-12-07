import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resultFormatProtectedJobS3OutputConfigurationInputSchema,
  type ResultFormatProtectedJobS3OutputConfigurationInput,
} from "./result-format-protected-job-s3-output-configuration-input.js";

export type ProtectedJobS3OutputConfigurationInput = {
  /**
   * The file format of the protected job results. If you don't specify a format, results are
   * written as CSV.
   */
  resultFormat?: ResultFormatProtectedJobS3OutputConfigurationInput;
  /** The S3 bucket for job output. */
  bucket: string;
  /** The S3 prefix to unload the protected job results. */
  keyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobS3OutputConfigurationInputSchema: Schema<ProtectedJobS3OutputConfigurationInput> =
  s.object<ProtectedJobS3OutputConfigurationInput>(
    {
      resultFormat: s.optional(s.lazy(() => resultFormatProtectedJobS3OutputConfigurationInputSchema)),
      bucket: s.string(),
      keyPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
