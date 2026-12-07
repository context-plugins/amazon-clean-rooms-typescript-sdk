import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the analysis template in the collaboration. */
export const FormatCollaborationAnalysisTemplate = {
  Sql: "SQL",
  Pyspark10: "PYSPARK_1_0",
  Pyspark20: "PYSPARK_2_0",
} as const;
export type FormatCollaborationAnalysisTemplate =
  | (typeof FormatCollaborationAnalysisTemplate)[keyof typeof FormatCollaborationAnalysisTemplate]
  | (string & {});

export const formatCollaborationAnalysisTemplateSchema: EnumSchema<FormatCollaborationAnalysisTemplate> =
  s.enumOf<FormatCollaborationAnalysisTemplate>(FormatCollaborationAnalysisTemplate);
