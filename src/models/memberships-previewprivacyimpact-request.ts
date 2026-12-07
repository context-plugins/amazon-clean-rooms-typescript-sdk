import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  previewPrivacyImpactParametersInputSchema,
  type PreviewPrivacyImpactParametersInput,
} from "./preview-privacy-impact-parameters-input.js";

export type MembershipsPreviewprivacyimpactRequest = {
  /** Exactly one member is set. */
  parameters: PreviewPrivacyImpactParametersInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsPreviewprivacyimpactRequestSchema: Schema<MembershipsPreviewprivacyimpactRequest> =
  s.object<MembershipsPreviewprivacyimpactRequest>(
    {
      parameters: previewPrivacyImpactParametersInputSchema,
    },
    { additionalProperties: s.json() },
  );
