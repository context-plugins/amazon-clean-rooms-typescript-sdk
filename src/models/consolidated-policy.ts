import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { consolidatedPolicyV1Schema, type ConsolidatedPolicyV1 } from "./consolidated-policy-v1.js";

/** Exactly one member is set. */
export type ConsolidatedPolicy = {
  /** Exactly one member is set. */
  v1?: ConsolidatedPolicyV1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consolidatedPolicySchema: Schema<ConsolidatedPolicy> = s.object<ConsolidatedPolicy>(
  {
    v1: s.optional(s.lazy(() => consolidatedPolicyV1Schema)),
  },
  { additionalProperties: s.json() },
);
