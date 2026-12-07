import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisTemplateArtifactSchema,
  type AnalysisTemplateArtifact,
} from "./analysis-template-artifact.js";

export type AnalysisTemplateArtifacts = {
  entryPoint: AnalysisTemplateArtifact;
  /** Additional artifacts for the analysis template. */
  additionalArtifacts?: AnalysisTemplateArtifact[];
  /** The role ARN for the analysis template artifacts. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisTemplateArtifactsSchema: Schema<AnalysisTemplateArtifacts> =
  s.object<AnalysisTemplateArtifacts>(
    {
      entryPoint: analysisTemplateArtifactSchema,
      additionalArtifacts: s.optional(s.array(s.lazy(() => analysisTemplateArtifactSchema))),
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
