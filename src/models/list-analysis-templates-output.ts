import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisTemplateSummarySchema, type AnalysisTemplateSummary } from "./analysis-template-summary.js";

export type ListAnalysisTemplatesOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Lists analysis template metadata. */
  analysisTemplateSummaries: AnalysisTemplateSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnalysisTemplatesOutputSchema: Schema<ListAnalysisTemplatesOutput> =
  s.object<ListAnalysisTemplatesOutput>(
    {
      nextToken: s.optional(s.string()),
      analysisTemplateSummaries: s.array(s.lazy(() => analysisTemplateSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
