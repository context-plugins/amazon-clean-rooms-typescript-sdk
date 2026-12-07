import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Ability = {
  CanQuery: "CAN_QUERY",
  CanReceiveResults: "CAN_RECEIVE_RESULTS",
  CanRunJob: "CAN_RUN_JOB",
  CanExportQueryAnalysisLog: "CAN_EXPORT_QUERY_ANALYSIS_LOG",
} as const;
export type Ability = (typeof Ability)[keyof typeof Ability] | (string & {});

export const abilitySchema: EnumSchema<Ability> = s.enumOf<Ability>(Ability);
