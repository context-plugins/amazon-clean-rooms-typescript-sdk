import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsAnalysistemplatesRequestUpdateAnalysisTemplate = {
  /** A new description for the analysis template. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsAnalysistemplatesRequestUpdateAnalysisTemplateSchema: Schema<MembershipsAnalysistemplatesRequestUpdateAnalysisTemplate> =
  s.object<MembershipsAnalysistemplatesRequestUpdateAnalysisTemplate>(
    {
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
