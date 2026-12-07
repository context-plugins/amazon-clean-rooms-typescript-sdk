import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalAnalysesSchema, type AdditionalAnalyses } from "./additional-analyses.js";

export type AnalysisRuleList = {
  /**
   * Columns that can be used to join a configured table with the table of the member who can query
   * and other members' configured tables.
   */
  joinColumns: string[];
  /**
   * The logical operators (if any) that are to be used in an INNER JOIN match condition. Default is
   * AND.
   */
  allowedJoinOperators?: string[];
  /** Columns that can be listed in the output. */
  listColumns: string[];
  /**
   * An indicator as to whether additional analyses (such as Clean Rooms ML) can be applied to the
   * output of the direct query.
   */
  additionalAnalyses?: AdditionalAnalyses;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRuleListSchema: Schema<AnalysisRuleList> = s.object<AnalysisRuleList>(
  {
    joinColumns: s.array(s.string()),
    allowedJoinOperators: s.optional(s.array(s.string())),
    listColumns: s.array(s.string()),
    additionalAnalyses: s.optional(s.lazy(() => additionalAnalysesSchema)),
  },
  { additionalProperties: s.json() },
);
