import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisLogExportSchema, type AnalysisLogExport } from "./analysis-log-export.js";

export type StartAnalysisLogExportOutput = {
  analysisLogExport: AnalysisLogExport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAnalysisLogExportOutputSchema: Schema<StartAnalysisLogExportOutput> =
  s.object<StartAnalysisLogExportOutput>(
    {
      analysisLogExport: analysisLogExportSchema,
    },
    { additionalProperties: s.json() },
  );
