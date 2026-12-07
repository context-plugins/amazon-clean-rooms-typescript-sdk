import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  additionalAnalysesConsolidatedPolicyListSchema,
  type AdditionalAnalysesConsolidatedPolicyList,
} from "./additional-analyses-consolidated-policy-list.js";

export type ConsolidatedPolicyList = {
  /** The columns to join on. */
  joinColumns: string[];
  /** The allowed join operators in the consolidated policy list. */
  allowedJoinOperators?: string[];
  /** The columns in the consolidated policy list. */
  listColumns: string[];
  /** Additional analyses for the consolidated policy list. */
  additionalAnalyses?: AdditionalAnalysesConsolidatedPolicyList;
  /** The allowed result receivers. */
  allowedResultReceivers?: string[];
  /** The additional analyses allowed by the consolidated policy list. */
  allowedAdditionalAnalyses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const consolidatedPolicyListSchema: Schema<ConsolidatedPolicyList> = s.object<ConsolidatedPolicyList>(
  {
    joinColumns: s.array(s.string()),
    allowedJoinOperators: s.optional(s.array(s.string())),
    listColumns: s.array(s.string()),
    additionalAnalyses: s.optional(s.lazy(() => additionalAnalysesConsolidatedPolicyListSchema)),
    allowedResultReceivers: s.optional(s.array(s.string())),
    allowedAdditionalAnalyses: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
