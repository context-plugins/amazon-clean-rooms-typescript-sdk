import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisLogExportErrorSchema, type AnalysisLogExportError } from "./analysis-log-export-error.js";
import {
  analysisLogExportResultConfigurationSchema,
  type AnalysisLogExportResultConfiguration,
} from "./analysis-log-export-result-configuration.js";
import { statusSchema, type Status } from "./status.js";

export type AnalysisLogExport = {
  /** The unique identifier of the analysis log export. */
  analysisLogExportId: string;
  /** The unique identifier of the protected query that the analysis logs were exported for. */
  analysisId: string;
  /**
   * The type of analysis that the logs were exported for. Currently, only PROTECTED_QUERY is
   * supported.
   *
   * @default "PROTECTED_QUERY"
   */
  analysisType?: "PROTECTED_QUERY";
  /** The unique identifier of the membership that the analysis log export belongs to. */
  membershipId: string;
  /**
   * The status of the analysis log export. Possible values are: IN_PROGRESS – The export is
   * currently running. SUCCESS – The export completed successfully. FAILED – The export failed. See
   * the error field for details.
   */
  status: Status;
  resultConfiguration: AnalysisLogExportResultConfiguration;
  /** The time the analysis log export was created. */
  createTime: string;
  /** The time the analysis log export was last updated. */
  updateTime: string;
  error?: AnalysisLogExportError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisLogExportSchema: Schema<AnalysisLogExport> = s.object<AnalysisLogExport>(
  {
    analysisLogExportId: s.string(),
    analysisId: s.string(),
    analysisType: s.defaulted(s.literal("PROTECTED_QUERY"), "PROTECTED_QUERY"),
    membershipId: s.string(),
    status: statusSchema,
    resultConfiguration: analysisLogExportResultConfigurationSchema,
    createTime: s.string(),
    updateTime: s.string(),
    error: s.optional(s.lazy(() => analysisLogExportErrorSchema)),
  },
  { additionalProperties: s.json() },
);
