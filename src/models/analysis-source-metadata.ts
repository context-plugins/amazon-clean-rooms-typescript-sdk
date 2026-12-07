import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisTemplateArtifactMetadataSchema,
  type AnalysisTemplateArtifactMetadata,
} from "./analysis-template-artifact-metadata.js";

/** Exactly one member is set. */
export type AnalysisSourceMetadata = {
  artifacts?: AnalysisTemplateArtifactMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisSourceMetadataSchema: Schema<AnalysisSourceMetadata> = s.object<AnalysisSourceMetadata>(
  {
    artifacts: s.optional(s.lazy(() => analysisTemplateArtifactMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
