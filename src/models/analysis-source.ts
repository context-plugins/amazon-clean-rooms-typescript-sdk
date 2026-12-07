import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisTemplateArtifactsSchema,
  type AnalysisTemplateArtifacts,
} from "./analysis-template-artifacts.js";

/** Exactly one member is set. */
export type AnalysisSource = {
  /** The query text. */
  text?: string;
  artifacts?: AnalysisTemplateArtifacts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisSourceSchema: Schema<AnalysisSource> = s.object<AnalysisSource>(
  {
    text: s.optional(s.string()),
    artifacts: s.optional(s.lazy(() => analysisTemplateArtifactsSchema)),
  },
  { additionalProperties: s.json() },
);
