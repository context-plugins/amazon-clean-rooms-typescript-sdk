import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the analysis log export. Possible values are: IN_PROGRESS – The export is currently
 * running. SUCCESS – The export completed successfully. FAILED – The export failed.
 */
export const StatusAnalysisLogExportSummary = {
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type StatusAnalysisLogExportSummary =
  | (typeof StatusAnalysisLogExportSummary)[keyof typeof StatusAnalysisLogExportSummary]
  | (string & {});

export const statusAnalysisLogExportSummarySchema: EnumSchema<StatusAnalysisLogExportSummary> =
  s.enumOf<StatusAnalysisLogExportSummary>(StatusAnalysisLogExportSummary);
