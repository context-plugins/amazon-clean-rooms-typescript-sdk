import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privacyImpactSchema, type PrivacyImpact } from "./privacy-impact.js";

export type PreviewPrivacyImpactOutput = {
  /** Exactly one member is set. */
  privacyImpact: PrivacyImpact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const previewPrivacyImpactOutputSchema: Schema<PreviewPrivacyImpactOutput> =
  s.object<PreviewPrivacyImpactOutput>(
    {
      privacyImpact: privacyImpactSchema,
    },
    { additionalProperties: s.json() },
  );
