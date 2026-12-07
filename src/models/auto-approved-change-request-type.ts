import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AutoApprovedChangeRequestType = {
  AddMember: "ADD_MEMBER",
  GrantReceiveResultsAbility: "GRANT_RECEIVE_RESULTS_ABILITY",
  RevokeReceiveResultsAbility: "REVOKE_RECEIVE_RESULTS_ABILITY",
  GrantExportQueryAnalysisLogAbility: "GRANT_EXPORT_QUERY_ANALYSIS_LOG_ABILITY",
  RevokeExportQueryAnalysisLogAbility: "REVOKE_EXPORT_QUERY_ANALYSIS_LOG_ABILITY",
} as const;
export type AutoApprovedChangeRequestType =
  | (typeof AutoApprovedChangeRequestType)[keyof typeof AutoApprovedChangeRequestType]
  | (string & {});

export const autoApprovedChangeRequestTypeSchema: EnumSchema<AutoApprovedChangeRequestType> =
  s.enumOf<AutoApprovedChangeRequestType>(AutoApprovedChangeRequestType);
