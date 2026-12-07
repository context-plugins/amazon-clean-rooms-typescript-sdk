import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PopulationAnalysisSqlParameters = {
  /** The SQL query string used to populate the intermediate table. */
  queryString?: string;
  /**
   * The Amazon Resource Name (ARN) of the analysis template to use for populating the intermediate
   * table.
   */
  analysisTemplateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const populationAnalysisSqlParametersSchema: Schema<PopulationAnalysisSqlParameters> =
  s.object<PopulationAnalysisSqlParameters>(
    {
      queryString: s.optional(s.string()),
      analysisTemplateArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
