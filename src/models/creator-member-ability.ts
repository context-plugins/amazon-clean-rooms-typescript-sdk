import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CreatorMemberAbility = {
  CanQuery: "CAN_QUERY",
  CanReceiveResults: "CAN_RECEIVE_RESULTS",
  CanRunJob: "CAN_RUN_JOB",
  CanExportQueryAnalysisLog: "CAN_EXPORT_QUERY_ANALYSIS_LOG",
} as const;
export type CreatorMemberAbility =
  | (typeof CreatorMemberAbility)[keyof typeof CreatorMemberAbility]
  | (string & {});

export const creatorMemberAbilitySchema: EnumSchema<CreatorMemberAbility> =
  s.enumOf<CreatorMemberAbility>(CreatorMemberAbility);
