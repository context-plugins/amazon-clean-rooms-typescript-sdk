import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipSyntheticDataGenerationPaymentConfig = {
  /** Indicates if this membership is responsible for paying for synthetic data generation. */
  isResponsible: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipSyntheticDataGenerationPaymentConfigSchema: Schema<MembershipSyntheticDataGenerationPaymentConfig> =
  s.object<MembershipSyntheticDataGenerationPaymentConfig>(
    {
      isResponsible: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
