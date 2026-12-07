import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";

export type AnalysisTemplateArtifact = {
  location: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisTemplateArtifactSchema: Schema<AnalysisTemplateArtifact> =
  s.object<AnalysisTemplateArtifact>(
    {
      location: s3LocationSchema,
    },
    { additionalProperties: s.json() },
  );
