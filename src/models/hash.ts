import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Hash = {
  /** The SHA-256 hash value. */
  sha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hashSchema: Schema<Hash> = s.object<Hash>(
  {
    sha256: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
