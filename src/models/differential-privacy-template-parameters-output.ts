import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DifferentialPrivacyTemplateParametersOutput = {
  /** The epsilon value that you specified. */
  epsilon: number;
  /**
   * Noise added per query is measured in terms of the number of users whose contributions you want
   * to obscure. This value governs the rate at which the privacy budget is depleted.
   */
  usersNoisePerQuery: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyTemplateParametersOutputSchema: Schema<DifferentialPrivacyTemplateParametersOutput> =
  s.object<DifferentialPrivacyTemplateParametersOutput>(
    {
      epsilon: s.int(),
      usersNoisePerQuery: s.int(),
    },
    { additionalProperties: s.json() },
  );
