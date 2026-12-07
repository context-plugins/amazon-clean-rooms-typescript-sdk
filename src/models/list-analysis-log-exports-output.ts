import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisLogExportSummarySchema,
  type AnalysisLogExportSummary,
} from "./analysis-log-export-summary.js";

export type ListAnalysisLogExportsOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** A list of analysis log exports. */
  analysisLogExports: AnalysisLogExportSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnalysisLogExportsOutputSchema: Schema<ListAnalysisLogExportsOutput> =
  s.object<ListAnalysisLogExportsOutput>(
    {
      nextToken: s.optional(s.string()),
      analysisLogExports: s.array(s.lazy(() => analysisLogExportSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
