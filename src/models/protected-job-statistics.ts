import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billedJobResourceUtilizationSchema,
  type BilledJobResourceUtilization,
} from "./billed-job-resource-utilization.js";

export type ProtectedJobStatistics = {
  /** The duration of the protected job, from creation until job completion, in milliseconds. */
  totalDurationInMillis?: number;
  billedResourceUtilization?: BilledJobResourceUtilization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobStatisticsSchema: Schema<ProtectedJobStatistics> = s.object<ProtectedJobStatistics>(
  {
    totalDurationInMillis: s.optional(s.int()),
    billedResourceUtilization: s.optional(s.lazy(() => billedJobResourceUtilizationSchema)),
  },
  { additionalProperties: s.json() },
);
