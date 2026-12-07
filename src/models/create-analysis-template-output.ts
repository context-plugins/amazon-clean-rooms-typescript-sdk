import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisTemplateSchema, type AnalysisTemplate } from "./analysis-template.js";

export type CreateAnalysisTemplateOutput = {
  analysisTemplate: AnalysisTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAnalysisTemplateOutputSchema: Schema<CreateAnalysisTemplateOutput> =
  s.object<CreateAnalysisTemplateOutput>(
    {
      analysisTemplate: analysisTemplateSchema,
    },
    { additionalProperties: s.json() },
  );
