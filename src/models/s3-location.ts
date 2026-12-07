import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Location = {
  /** The bucket name. */
  bucket: string;
  /** The object key. */
  key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3LocationSchema: Schema<S3Location> = s.object<S3Location>(
  {
    bucket: s.string(),
    key: s.string(),
  },
  { additionalProperties: s.json() },
);
