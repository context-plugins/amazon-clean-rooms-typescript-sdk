import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedJobS3Output = {
  /** The S3 location for the protected job output. */
  location: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobS3OutputSchema: Schema<ProtectedJobS3Output> = s.object<ProtectedJobS3Output>(
  {
    location: s.string(),
  },
  { additionalProperties: s.json() },
);
