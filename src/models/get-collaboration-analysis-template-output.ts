import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationAnalysisTemplateSchema,
  type CollaborationAnalysisTemplate,
} from "./collaboration-analysis-template.js";

export type GetCollaborationAnalysisTemplateOutput = {
  collaborationAnalysisTemplate: CollaborationAnalysisTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCollaborationAnalysisTemplateOutputSchema: Schema<GetCollaborationAnalysisTemplateOutput> =
  s.object<GetCollaborationAnalysisTemplateOutput>(
    {
      collaborationAnalysisTemplate: collaborationAnalysisTemplateSchema,
    },
    { additionalProperties: s.json() },
  );
