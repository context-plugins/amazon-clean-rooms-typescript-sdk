import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modelInferencePaymentConfigSchema,
  type ModelInferencePaymentConfig,
} from "./model-inference-payment-config.js";
import {
  modelTrainingPaymentConfigSchema,
  type ModelTrainingPaymentConfig,
} from "./model-training-payment-config.js";
import {
  syntheticDataGenerationPaymentConfigSchema,
  type SyntheticDataGenerationPaymentConfig,
} from "./synthetic-data-generation-payment-config.js";

export type MlPaymentConfig = {
  modelTraining?: ModelTrainingPaymentConfig;
  modelInference?: ModelInferencePaymentConfig;
  syntheticDataGeneration?: SyntheticDataGenerationPaymentConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mlPaymentConfigSchema: Schema<MlPaymentConfig> = s.object<MlPaymentConfig>(
  {
    modelTraining: s.optional(s.lazy(() => modelTrainingPaymentConfigSchema)),
    modelInference: s.optional(s.lazy(() => modelInferencePaymentConfigSchema)),
    syntheticDataGeneration: s.optional(s.lazy(() => syntheticDataGenerationPaymentConfigSchema)),
  },
  { additionalProperties: s.json() },
);
