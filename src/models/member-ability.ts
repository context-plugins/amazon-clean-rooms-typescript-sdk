import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MemberAbility = {
  CanQuery: "CAN_QUERY",
  CanReceiveResults: "CAN_RECEIVE_RESULTS",
  CanRunJob: "CAN_RUN_JOB",
  CanExportQueryAnalysisLog: "CAN_EXPORT_QUERY_ANALYSIS_LOG",
} as const;
export type MemberAbility = (typeof MemberAbility)[keyof typeof MemberAbility] | (string & {});

export const memberAbilitySchema: EnumSchema<MemberAbility> = s.enumOf<MemberAbility>(MemberAbility);
