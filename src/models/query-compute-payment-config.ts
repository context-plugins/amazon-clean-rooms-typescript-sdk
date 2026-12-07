import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryComputePaymentConfig = {
  /**
   * Indicates whether the collaboration creator has configured the collaboration member to pay for
   * query compute costs (TRUE) or has not configured the collaboration member to pay for query
   * compute costs (FALSE). One or more members can be configured as payer candidates for query
   * compute costs. If the collaboration creator hasn't specified anyone as the member paying for
   * query compute costs, then the member who can query is the default payer.
   */
  isResponsible: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryComputePaymentConfigSchema: Schema<QueryComputePaymentConfig> =
  s.object<QueryComputePaymentConfig>(
    {
      isResponsible: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
