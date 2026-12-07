import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AutoApprovedChangeType = {
  AddMember: "ADD_MEMBER",
  GrantReceiveResultsAbility: "GRANT_RECEIVE_RESULTS_ABILITY",
  RevokeReceiveResultsAbility: "REVOKE_RECEIVE_RESULTS_ABILITY",
  GrantExportQueryAnalysisLogAbility: "GRANT_EXPORT_QUERY_ANALYSIS_LOG_ABILITY",
  RevokeExportQueryAnalysisLogAbility: "REVOKE_EXPORT_QUERY_ANALYSIS_LOG_ABILITY",
} as const;
export type AutoApprovedChangeType =
  | (typeof AutoApprovedChangeType)[keyof typeof AutoApprovedChangeType]
  | (string & {});

export const autoApprovedChangeTypeSchema: EnumSchema<AutoApprovedChangeType> =
  s.enumOf<AutoApprovedChangeType>(AutoApprovedChangeType);
