import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  differentialPrivacySensitivityParametersSchema,
  type DifferentialPrivacySensitivityParameters,
} from "./differential-privacy-sensitivity-parameters.js";

export type DifferentialPrivacyParameters = {
  /**
   * Provides the sensitivity parameters that you can use to better understand the total amount of
   * noise in query results.
   */
  sensitivityParameters: DifferentialPrivacySensitivityParameters[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyParametersSchema: Schema<DifferentialPrivacyParameters> =
  s.object<DifferentialPrivacyParameters>(
    {
      sensitivityParameters: s.array(s.lazy(() => differentialPrivacySensitivityParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
