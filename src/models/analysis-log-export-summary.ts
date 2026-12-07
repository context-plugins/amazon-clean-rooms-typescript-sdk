import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAnalysisLogExportSummarySchema,
  type StatusAnalysisLogExportSummary,
} from "./status-analysis-log-export-summary.js";

export type AnalysisLogExportSummary = {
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
  /**
   * The status of the analysis log export. Possible values are: IN_PROGRESS – The export is
   * currently running. SUCCESS – The export completed successfully. FAILED – The export failed.
   */
  status: StatusAnalysisLogExportSummary;
  /** The time the analysis log export was created. */
  createTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisLogExportSummarySchema: Schema<AnalysisLogExportSummary> =
  s.object<AnalysisLogExportSummary>(
    {
      analysisLogExportId: s.string(),
      analysisId: s.string(),
      analysisType: s.defaulted(s.literal("PROTECTED_QUERY"), "PROTECTED_QUERY"),
      status: statusAnalysisLogExportSummarySchema,
      createTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
