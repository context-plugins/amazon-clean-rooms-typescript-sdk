import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelInferencePaymentConfig = {
  /**
   * Indicates whether the collaboration creator has configured the collaboration member to pay for
   * model inference costs (TRUE) or has not configured the collaboration member to pay for model
   * inference costs (FALSE). One or more members can be configured as payer candidates for model
   * inference costs. If the collaboration creator hasn't specified anyone as the member paying for
   * model inference costs, then the member who can query is the default payer.
   */
  isResponsible: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelInferencePaymentConfigSchema: Schema<ModelInferencePaymentConfig> =
  s.object<ModelInferencePaymentConfig>(
    {
      isResponsible: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
