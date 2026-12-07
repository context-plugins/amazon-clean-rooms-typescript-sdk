import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAwsCleanRoomsServiceChangerequestsApi = {
  AddMember: "ADD_MEMBER",
  GrantReceiveResultsAbility: "GRANT_RECEIVE_RESULTS_ABILITY",
  RevokeReceiveResultsAbility: "REVOKE_RECEIVE_RESULTS_ABILITY",
  EditAutoApprovedChangeTypes: "EDIT_AUTO_APPROVED_CHANGE_TYPES",
  AddPayerCandidate: "ADD_PAYER_CANDIDATE",
  RemovePayerCandidate: "REMOVE_PAYER_CANDIDATE",
  GrantCanReceiveModelOutput: "GRANT_CAN_RECEIVE_MODEL_OUTPUT",
  GrantCanReceiveInferenceOutput: "GRANT_CAN_RECEIVE_INFERENCE_OUTPUT",
  RevokeCanReceiveModelOutput: "REVOKE_CAN_RECEIVE_MODEL_OUTPUT",
  RevokeCanReceiveInferenceOutput: "REVOKE_CAN_RECEIVE_INFERENCE_OUTPUT",
  GrantExportQueryAnalysisLogAbility: "GRANT_EXPORT_QUERY_ANALYSIS_LOG_ABILITY",
  RevokeExportQueryAnalysisLogAbility: "REVOKE_EXPORT_QUERY_ANALYSIS_LOG_ABILITY",
} as const;
export type TypeAwsCleanRoomsServiceChangerequestsApi =
  | (typeof TypeAwsCleanRoomsServiceChangerequestsApi)[keyof typeof TypeAwsCleanRoomsServiceChangerequestsApi]
  | (string & {});

export const typeAwsCleanRoomsServiceChangerequestsApiSchema: EnumSchema<TypeAwsCleanRoomsServiceChangerequestsApi> =
  s.enumOf<TypeAwsCleanRoomsServiceChangerequestsApi>(TypeAwsCleanRoomsServiceChangerequestsApi);
