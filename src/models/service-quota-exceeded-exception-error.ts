import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceQuotaExceededExceptionError = {
  message: string;
  /** The name of the quota. */
  quotaName: string;
  /** The value of the quota. */
  quotaValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionErrorSchema: Schema<ServiceQuotaExceededExceptionError> =
  s.object<ServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
      quotaName: s.string(),
      quotaValue: s.float64(),
    },
    { additionalProperties: s.json() },
  );
