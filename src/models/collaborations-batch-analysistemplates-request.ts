import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollaborationsBatchAnalysistemplatesRequest = {
  /**
   * The Amazon Resource Name (ARN) associated with the analysis template within a collaboration.
   */
  analysisTemplateArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationsBatchAnalysistemplatesRequestSchema: Schema<CollaborationsBatchAnalysistemplatesRequest> =
  s.object<CollaborationsBatchAnalysistemplatesRequest>(
    {
      analysisTemplateArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
