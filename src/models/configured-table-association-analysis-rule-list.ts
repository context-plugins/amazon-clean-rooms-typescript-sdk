import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfiguredTableAssociationAnalysisRuleList = {
  /**
   * The list of collaboration members who are allowed to receive results of queries run with this
   * configured table.
   */
  allowedResultReceivers?: string[];
  /**
   * The list of resources or wildcards (ARNs) that are allowed to perform additional analysis on
   * query output.
   */
  allowedAdditionalAnalyses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAssociationAnalysisRuleListSchema: Schema<ConfiguredTableAssociationAnalysisRuleList> =
  s.object<ConfiguredTableAssociationAnalysisRuleList>(
    {
      allowedResultReceivers: s.optional(s.array(s.string())),
      allowedAdditionalAnalyses: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
