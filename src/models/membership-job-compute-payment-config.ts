import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipJobComputePaymentConfig = {
  /**
   * Indicates whether the collaboration member has accepted to pay for job compute costs (TRUE) or
   * has not accepted to pay for query and job compute costs (FALSE). There can be one or more
   * members who are designated as payer candidates for queries and jobs. An error message is
   * returned for the following reasons: If you set the value to FALSE but you are responsible to
   * pay for query and job compute costs. If you set the value to TRUE but you are not responsible
   * to pay for query and job compute costs.
   */
  isResponsible: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipJobComputePaymentConfigSchema: Schema<MembershipJobComputePaymentConfig> =
  s.object<MembershipJobComputePaymentConfig>(
    {
      isResponsible: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
