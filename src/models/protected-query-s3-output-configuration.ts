import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultFormatSchema, type ResultFormat } from "./result-format.js";

export type ProtectedQueryS3OutputConfiguration = {
  /** Intended file format of the result. */
  resultFormat: ResultFormat;
  /** The S3 bucket to unload the protected query results. */
  bucket: string;
  /** The S3 prefix to unload the protected query results. */
  keyPrefix?: string;
  /**
   * Indicates whether files should be output as a single file (TRUE) or output as multiple files
   * (FALSE). This parameter is only supported for analyses with the Spark analytics engine.
   */
  singleFileOutput?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryS3OutputConfigurationSchema: Schema<ProtectedQueryS3OutputConfiguration> =
  s.object<ProtectedQueryS3OutputConfiguration>(
    {
      resultFormat: resultFormatSchema,
      bucket: s.string(),
      keyPrefix: s.optional(s.string()),
      singleFileOutput: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
