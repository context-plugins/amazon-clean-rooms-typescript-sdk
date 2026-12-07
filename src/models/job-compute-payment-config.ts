import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobComputePaymentConfig = {
  /**
   * Indicates whether the collaboration creator has configured the collaboration member to pay for
   * query and job compute costs (TRUE) or has not configured the collaboration member to pay for
   * query and job compute costs (FALSE). One or more members can be configured as payer candidates
   * for query and job compute costs. An error is returned if the collaboration creator sets a FALSE
   * value for the member who can run queries and jobs.
   */
  isResponsible: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobComputePaymentConfigSchema: Schema<JobComputePaymentConfig> =
  s.object<JobComputePaymentConfig>(
    {
      isResponsible: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
