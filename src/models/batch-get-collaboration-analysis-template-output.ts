import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchGetCollaborationAnalysisTemplateErrorSchema,
  type BatchGetCollaborationAnalysisTemplateError,
} from "./batch-get-collaboration-analysis-template-error.js";
import {
  collaborationAnalysisTemplateSchema,
  type CollaborationAnalysisTemplate,
} from "./collaboration-analysis-template.js";

export type BatchGetCollaborationAnalysisTemplateOutput = {
  /** The retrieved list of analysis templates within a collaboration. */
  collaborationAnalysisTemplates: CollaborationAnalysisTemplate[];
  /**
   * Error reasons for collaboration analysis templates that could not be retrieved. One error is
   * returned for every collaboration analysis template that could not be retrieved.
   */
  errors: BatchGetCollaborationAnalysisTemplateError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCollaborationAnalysisTemplateOutputSchema: Schema<BatchGetCollaborationAnalysisTemplateOutput> =
  s.object<BatchGetCollaborationAnalysisTemplateOutput>(
    {
      collaborationAnalysisTemplates: s.array(s.lazy(() => collaborationAnalysisTemplateSchema)),
      errors: s.array(s.lazy(() => batchGetCollaborationAnalysisTemplateErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
