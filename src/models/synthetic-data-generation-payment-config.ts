import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyntheticDataGenerationPaymentConfig = {
  /** Indicates who is responsible for paying for synthetic data generation. */
  isResponsible: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syntheticDataGenerationPaymentConfigSchema: Schema<SyntheticDataGenerationPaymentConfig> =
  s.object<SyntheticDataGenerationPaymentConfig>(
    {
      isResponsible: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
