import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisTemplateSchema, type AnalysisTemplate } from "./analysis-template.js";

export type UpdateAnalysisTemplateOutput = {
  analysisTemplate: AnalysisTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnalysisTemplateOutputSchema: Schema<UpdateAnalysisTemplateOutput> =
  s.object<UpdateAnalysisTemplateOutput>(
    {
      analysisTemplate: analysisTemplateSchema,
    },
    { additionalProperties: s.json() },
  );
