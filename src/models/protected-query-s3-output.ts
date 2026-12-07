import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedQueryS3Output = {
  /** The S3 location of the result. */
  location: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryS3OutputSchema: Schema<ProtectedQueryS3Output> = s.object<ProtectedQueryS3Output>(
  {
    location: s.string(),
  },
  { additionalProperties: s.json() },
);
