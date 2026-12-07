import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DifferentialPrivacyTemplateUpdateParameters = {
  /** The updated epsilon value that you want to use. */
  epsilon?: number;
  /**
   * The updated value of noise added per query. It is measured in terms of the number of users
   * whose contributions you want to obscure. This value governs the rate at which the privacy
   * budget is depleted.
   */
  usersNoisePerQuery?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyTemplateUpdateParametersSchema: Schema<DifferentialPrivacyTemplateUpdateParameters> =
  s.object<DifferentialPrivacyTemplateUpdateParameters>(
    {
      epsilon: s.optional(s.int()),
      usersNoisePerQuery: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
