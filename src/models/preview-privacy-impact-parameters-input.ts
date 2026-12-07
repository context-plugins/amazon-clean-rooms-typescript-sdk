import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  differentialPrivacyPreviewParametersInputSchema,
  type DifferentialPrivacyPreviewParametersInput,
} from "./differential-privacy-preview-parameters-input.js";

/** Exactly one member is set. */
export type PreviewPrivacyImpactParametersInput = {
  differentialPrivacy?: DifferentialPrivacyPreviewParametersInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const previewPrivacyImpactParametersInputSchema: Schema<PreviewPrivacyImpactParametersInput> =
  s.object<PreviewPrivacyImpactParametersInput>(
    {
      differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyPreviewParametersInputSchema)),
    },
    { additionalProperties: s.json() },
  );
