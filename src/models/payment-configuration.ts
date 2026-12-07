import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobComputePaymentConfigSchema, type JobComputePaymentConfig } from "./job-compute-payment-config.js";
import { mlPaymentConfigSchema, type MlPaymentConfig } from "./ml-payment-config.js";
import {
  queryComputePaymentConfigSchema,
  type QueryComputePaymentConfig,
} from "./query-compute-payment-config.js";

export type PaymentConfiguration = {
  queryCompute: QueryComputePaymentConfig;
  machineLearning?: MlPaymentConfig;
  jobCompute?: JobComputePaymentConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentConfigurationSchema: Schema<PaymentConfiguration> = s.object<PaymentConfiguration>(
  {
    queryCompute: queryComputePaymentConfigSchema,
    machineLearning: s.optional(s.lazy(() => mlPaymentConfigSchema)),
    jobCompute: s.optional(s.lazy(() => jobComputePaymentConfigSchema)),
  },
  { additionalProperties: s.json() },
);
