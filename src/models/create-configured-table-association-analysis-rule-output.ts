import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAssociationAnalysisRuleSchema,
  type ConfiguredTableAssociationAnalysisRule,
} from "./configured-table-association-analysis-rule.js";

export type CreateConfiguredTableAssociationAnalysisRuleOutput = {
  analysisRule: ConfiguredTableAssociationAnalysisRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConfiguredTableAssociationAnalysisRuleOutputSchema: Schema<CreateConfiguredTableAssociationAnalysisRuleOutput> =
  s.object<CreateConfiguredTableAssociationAnalysisRuleOutput>(
    {
      analysisRule: configuredTableAssociationAnalysisRuleSchema,
    },
    { additionalProperties: s.json() },
  );
