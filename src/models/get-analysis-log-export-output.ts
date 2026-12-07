import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisLogExportSchema, type AnalysisLogExport } from "./analysis-log-export.js";

export type GetAnalysisLogExportOutput = {
  analysisLogExport: AnalysisLogExport;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnalysisLogExportOutputSchema: Schema<GetAnalysisLogExportOutput> =
  s.object<GetAnalysisLogExportOutput>(
    {
      analysisLogExport: analysisLogExportSchema,
    },
    { additionalProperties: s.json() },
  );
