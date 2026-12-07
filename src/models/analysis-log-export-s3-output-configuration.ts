import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalysisLogExportS3OutputConfiguration = {
  /**
   * The S3 bucket that the exported analysis logs are written to. The bucket must be in the same
   * Amazon Web Services Region as the collaboration.
   */
  bucket: string;
  /**
   * The S3 key prefix under which the exported analysis logs are written. Only one export can be in
   * progress at a time for a given query and destination. To export the same query twice at once,
   * use a different key prefix for the second export.
   */
  keyPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisLogExportS3OutputConfigurationSchema: Schema<AnalysisLogExportS3OutputConfiguration> =
  s.object<AnalysisLogExportS3OutputConfiguration>(
    {
      bucket: s.string(),
      keyPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
