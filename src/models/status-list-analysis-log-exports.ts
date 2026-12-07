import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListAnalysisLogExports = {
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type StatusListAnalysisLogExports =
  | (typeof StatusListAnalysisLogExports)[keyof typeof StatusListAnalysisLogExports]
  | (string & {});

export const statusListAnalysisLogExportsSchema: EnumSchema<StatusListAnalysisLogExports> =
  s.enumOf<StatusListAnalysisLogExports>(StatusListAnalysisLogExports);
