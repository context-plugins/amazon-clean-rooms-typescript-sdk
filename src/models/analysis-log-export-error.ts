import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalysisLogExportError = {
  /** The error code for the analysis log export. */
  code: string;
  /** The message for the analysis log export error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisLogExportErrorSchema: Schema<AnalysisLogExportError> = s.object<AnalysisLogExportError>(
  {
    code: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
