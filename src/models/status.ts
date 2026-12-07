import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the analysis log export. Possible values are: IN_PROGRESS – The export is currently
 * running. SUCCESS – The export completed successfully. FAILED – The export failed. See the error
 * field for details.
 */
export const Status = {
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
