import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hashSchema, type Hash } from "./hash.js";

export type AnalysisTemplateArtifactMetadata = {
  entryPointHash: Hash;
  /** Additional artifact hashes for the analysis template. */
  additionalArtifactHashes?: Hash[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisTemplateArtifactMetadataSchema: Schema<AnalysisTemplateArtifactMetadata> =
  s.object<AnalysisTemplateArtifactMetadata>(
    {
      entryPointHash: hashSchema,
      additionalArtifactHashes: s.optional(s.array(s.lazy(() => hashSchema))),
    },
    { additionalProperties: s.json() },
  );
