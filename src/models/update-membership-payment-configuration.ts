import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipJobComputePaymentConfigSchema,
  type MembershipJobComputePaymentConfig,
} from "./membership-job-compute-payment-config.js";
import {
  membershipMlPaymentConfigSchema,
  type MembershipMlPaymentConfig,
} from "./membership-ml-payment-config.js";
import {
  membershipQueryComputePaymentConfigSchema,
  type MembershipQueryComputePaymentConfig,
} from "./membership-query-compute-payment-config.js";

export type UpdateMembershipPaymentConfiguration = {
  queryCompute?: MembershipQueryComputePaymentConfig;
  machineLearning?: MembershipMlPaymentConfig;
  jobCompute?: MembershipJobComputePaymentConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateMembershipPaymentConfigurationSchema: Schema<UpdateMembershipPaymentConfiguration> =
  s.object<UpdateMembershipPaymentConfiguration>(
    {
      queryCompute: s.optional(s.lazy(() => membershipQueryComputePaymentConfigSchema)),
      machineLearning: s.optional(s.lazy(() => membershipMlPaymentConfigSchema)),
      jobCompute: s.optional(s.lazy(() => membershipJobComputePaymentConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
