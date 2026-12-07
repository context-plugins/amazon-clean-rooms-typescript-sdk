import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  populationAnalysisSqlParametersSchema,
  type PopulationAnalysisSqlParameters,
} from "./population-analysis-sql-parameters.js";

/** Exactly one member is set. */
export type PopulationAnalysisConfiguration = {
  sqlParameters?: PopulationAnalysisSqlParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const populationAnalysisConfigurationSchema: Schema<PopulationAnalysisConfiguration> =
  s.object<PopulationAnalysisConfiguration>(
    {
      sqlParameters: s.optional(s.lazy(() => populationAnalysisSqlParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
