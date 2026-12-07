import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billedResourceUtilizationSchema,
  type BilledResourceUtilization,
} from "./billed-resource-utilization.js";

export type ProtectedQueryStatistics = {
  /** The duration of the protected query, from creation until query completion, in milliseconds. */
  totalDurationInMillis?: number;
  billedResourceUtilization?: BilledResourceUtilization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryStatisticsSchema: Schema<ProtectedQueryStatistics> =
  s.object<ProtectedQueryStatistics>(
    {
      totalDurationInMillis: s.optional(s.int()),
      billedResourceUtilization: s.optional(s.lazy(() => billedResourceUtilizationSchema)),
    },
    { additionalProperties: s.json() },
  );
