import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationAnalysisTemplateSummarySchema,
  type CollaborationAnalysisTemplateSummary,
} from "./collaboration-analysis-template-summary.js";

export type ListCollaborationAnalysisTemplatesOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** The metadata of the analysis template within a collaboration. */
  collaborationAnalysisTemplateSummaries: CollaborationAnalysisTemplateSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCollaborationAnalysisTemplatesOutputSchema: Schema<ListCollaborationAnalysisTemplatesOutput> =
  s.object<ListCollaborationAnalysisTemplatesOutput>(
    {
      nextToken: s.optional(s.string()),
      collaborationAnalysisTemplateSummaries: s.array(
        s.lazy(() => collaborationAnalysisTemplateSummarySchema),
      ),
    },
    { additionalProperties: s.json() },
  );
