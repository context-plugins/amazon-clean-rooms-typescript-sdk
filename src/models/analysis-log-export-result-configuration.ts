import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisLogExportOutputConfigurationSchema,
  type AnalysisLogExportOutputConfiguration,
} from "./analysis-log-export-output-configuration.js";

export type AnalysisLogExportResultConfiguration = {
  outputConfiguration: AnalysisLogExportOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisLogExportResultConfigurationSchema: Schema<AnalysisLogExportResultConfiguration> =
  s.object<AnalysisLogExportResultConfiguration>(
    {
      outputConfiguration: analysisLogExportOutputConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
