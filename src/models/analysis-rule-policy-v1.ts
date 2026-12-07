import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisRuleAggregationSchema, type AnalysisRuleAggregation } from "./analysis-rule-aggregation.js";
import { analysisRuleCustomSchema, type AnalysisRuleCustom } from "./analysis-rule-custom.js";
import {
  analysisRuleIdMappingTableSchema,
  type AnalysisRuleIdMappingTable,
} from "./analysis-rule-id-mapping-table.js";
import { analysisRuleListSchema, type AnalysisRuleList } from "./analysis-rule-list.js";

/** Exactly one member is set. */
export type AnalysisRulePolicyV1 = {
  list?: AnalysisRuleList;
  aggregation?: AnalysisRuleAggregation;
  custom?: AnalysisRuleCustom;
  idMappingTable?: AnalysisRuleIdMappingTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisRulePolicyV1Schema: Schema<AnalysisRulePolicyV1> = s.object<AnalysisRulePolicyV1>(
  {
    list: s.optional(s.lazy(() => analysisRuleListSchema)),
    aggregation: s.optional(s.lazy(() => analysisRuleAggregationSchema)),
    custom: s.optional(s.lazy(() => analysisRuleCustomSchema)),
    idMappingTable: s.optional(s.lazy(() => analysisRuleIdMappingTableSchema)),
  },
  { additionalProperties: s.json() },
);
