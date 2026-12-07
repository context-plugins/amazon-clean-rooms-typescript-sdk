import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedJobS3OutputConfigurationOutput = {
  /** The S3 bucket for job output. */
  bucket: string;
  /** The S3 prefix to unload the protected job results. */
  keyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobS3OutputConfigurationOutputSchema: Schema<ProtectedJobS3OutputConfigurationOutput> =
  s.object<ProtectedJobS3OutputConfigurationOutput>(
    {
      bucket: s.string(),
      keyPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
