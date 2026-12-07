import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the version. */
export const StatusIntermediateTableVersionSummary = {
  PopulateStarted: "POPULATE_STARTED",
  PopulateSuccess: "POPULATE_SUCCESS",
  PopulateFailed: "POPULATE_FAILED",
  RetentionPeriodExpired: "RETENTION_PERIOD_EXPIRED",
} as const;
export type StatusIntermediateTableVersionSummary =
  | (typeof StatusIntermediateTableVersionSummary)[keyof typeof StatusIntermediateTableVersionSummary]
  | (string & {});

export const statusIntermediateTableVersionSummarySchema: EnumSchema<StatusIntermediateTableVersionSummary> =
  s.enumOf<StatusIntermediateTableVersionSummary>(StatusIntermediateTableVersionSummary);
