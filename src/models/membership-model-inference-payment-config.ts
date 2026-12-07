import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipModelInferencePaymentConfig = {
  /**
   * Indicates whether the collaboration member has accepted to pay for model inference costs (TRUE)
   * or has not accepted to pay for model inference costs (FALSE). If the collaboration creator has
   * not specified anyone to pay for model inference costs, then the member who can query is the
   * default payer. An error message is returned for the following reasons: If you set the value to
   * FALSE but you are responsible to pay for model inference costs. If you set the value to TRUE
   * but you are not responsible to pay for model inference costs.
   */
  isResponsible: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipModelInferencePaymentConfigSchema: Schema<MembershipModelInferencePaymentConfig> =
  s.object<MembershipModelInferencePaymentConfig>(
    {
      isResponsible: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
