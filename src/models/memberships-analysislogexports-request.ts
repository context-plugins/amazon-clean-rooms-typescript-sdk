import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisLogExportResultConfigurationSchema,
  type AnalysisLogExportResultConfiguration,
} from "./analysis-log-export-result-configuration.js";

export type MembershipsAnalysislogexportsRequest = {
  /** The unique identifier of the protected query that you want to export the analysis logs for. */
  analysisId: string;
  /**
   * The type of analysis that the logs are exported for. Currently, only PROTECTED_QUERY is
   * supported.
   *
   * @default "PROTECTED_QUERY"
   */
  analysisType?: "PROTECTED_QUERY";
  resultConfiguration: AnalysisLogExportResultConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsAnalysislogexportsRequestSchema: Schema<MembershipsAnalysislogexportsRequest> =
  s.object<MembershipsAnalysislogexportsRequest>(
    {
      analysisId: s.string(),
      analysisType: s.defaulted(s.literal("PROTECTED_QUERY"), "PROTECTED_QUERY"),
      resultConfiguration: analysisLogExportResultConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
