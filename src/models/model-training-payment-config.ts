import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelTrainingPaymentConfig = {
  /**
   * Indicates whether the collaboration creator has configured the collaboration member to pay for
   * model training costs (TRUE) or has not configured the collaboration member to pay for model
   * training costs (FALSE). One or more members can be configured as payer candidates for model
   * training costs. If the collaboration creator hasn't specified anyone as the member paying for
   * model training costs, then the member who can query is the default payer.
   */
  isResponsible: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelTrainingPaymentConfigSchema: Schema<ModelTrainingPaymentConfig> =
  s.object<ModelTrainingPaymentConfig>(
    {
      isResponsible: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
