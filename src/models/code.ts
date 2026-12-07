import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The schema status reason code. */
export const Code = {
  AnalysisRuleMissing: "ANALYSIS_RULE_MISSING",
  AnalysisTemplatesNotConfigured: "ANALYSIS_TEMPLATES_NOT_CONFIGURED",
  AnalysisProvidersNotConfigured: "ANALYSIS_PROVIDERS_NOT_CONFIGURED",
  DifferentialPrivacyPolicyNotConfigured: "DIFFERENTIAL_PRIVACY_POLICY_NOT_CONFIGURED",
  IdMappingTableNotPopulated: "ID_MAPPING_TABLE_NOT_POPULATED",
  CollaborationAnalysisRuleNotConfigured: "COLLABORATION_ANALYSIS_RULE_NOT_CONFIGURED",
  AdditionalAnalysesNotConfigured: "ADDITIONAL_ANALYSES_NOT_CONFIGURED",
  ResultReceiversNotConfigured: "RESULT_RECEIVERS_NOT_CONFIGURED",
  AdditionalAnalysesNotAllowed: "ADDITIONAL_ANALYSES_NOT_ALLOWED",
  ResultReceiversNotAllowed: "RESULT_RECEIVERS_NOT_ALLOWED",
  AnalysisRuleTypesNotCompatible: "ANALYSIS_RULE_TYPES_NOT_COMPATIBLE",
  IntermediateTableNotPopulated: "INTERMEDIATE_TABLE_NOT_POPULATED",
  IntermediateTableAnalysisRuleMissing: "INTERMEDIATE_TABLE_ANALYSIS_RULE_MISSING",
  IntermediateTableBaseTableRemoved: "INTERMEDIATE_TABLE_BASE_TABLE_REMOVED",
  IntermediateTableInheritedConstraintsViolated: "INTERMEDIATE_TABLE_INHERITED_CONSTRAINTS_VIOLATED",
  IntermediateTableDisallowedByDataProvider: "INTERMEDIATE_TABLE_DISALLOWED_BY_DATA_PROVIDER",
  IntermediateTableRetentionPeriodExpired: "INTERMEDIATE_TABLE_RETENTION_PERIOD_EXPIRED",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
