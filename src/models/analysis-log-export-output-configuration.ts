import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisLogExportS3OutputConfigurationSchema,
  type AnalysisLogExportS3OutputConfiguration,
} from "./analysis-log-export-s3-output-configuration.js";

export type AnalysisLogExportOutputConfiguration = {
  s3: AnalysisLogExportS3OutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisLogExportOutputConfigurationSchema: Schema<AnalysisLogExportOutputConfiguration> =
  s.object<AnalysisLogExportOutputConfiguration>(
    {
      s3: analysisLogExportS3OutputConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
