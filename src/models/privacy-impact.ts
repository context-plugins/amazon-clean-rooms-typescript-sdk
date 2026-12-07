import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  differentialPrivacyPrivacyImpactSchema,
  type DifferentialPrivacyPrivacyImpact,
} from "./differential-privacy-privacy-impact.js";

/** Exactly one member is set. */
export type PrivacyImpact = {
  differentialPrivacy?: DifferentialPrivacyPrivacyImpact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyImpactSchema: Schema<PrivacyImpact> = s.object<PrivacyImpact>(
  {
    differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyPrivacyImpactSchema)),
  },
  { additionalProperties: s.json() },
);
