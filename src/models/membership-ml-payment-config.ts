import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipModelInferencePaymentConfigSchema,
  type MembershipModelInferencePaymentConfig,
} from "./membership-model-inference-payment-config.js";
import {
  membershipModelTrainingPaymentConfigSchema,
  type MembershipModelTrainingPaymentConfig,
} from "./membership-model-training-payment-config.js";
import {
  membershipSyntheticDataGenerationPaymentConfigSchema,
  type MembershipSyntheticDataGenerationPaymentConfig,
} from "./membership-synthetic-data-generation-payment-config.js";

export type MembershipMlPaymentConfig = {
  modelTraining?: MembershipModelTrainingPaymentConfig;
  modelInference?: MembershipModelInferencePaymentConfig;
  syntheticDataGeneration?: MembershipSyntheticDataGenerationPaymentConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipMlPaymentConfigSchema: Schema<MembershipMlPaymentConfig> =
  s.object<MembershipMlPaymentConfig>(
    {
      modelTraining: s.optional(s.lazy(() => membershipModelTrainingPaymentConfigSchema)),
      modelInference: s.optional(s.lazy(() => membershipModelInferencePaymentConfigSchema)),
      syntheticDataGeneration: s.optional(s.lazy(() => membershipSyntheticDataGenerationPaymentConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
