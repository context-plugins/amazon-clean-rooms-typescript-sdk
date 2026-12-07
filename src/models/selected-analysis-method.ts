import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SelectedAnalysisMethod = {
  DirectQuery: "DIRECT_QUERY",
  DirectJob: "DIRECT_JOB",
} as const;
export type SelectedAnalysisMethod =
  | (typeof SelectedAnalysisMethod)[keyof typeof SelectedAnalysisMethod]
  | (string & {});

export const selectedAnalysisMethodSchema: EnumSchema<SelectedAnalysisMethod> =
  s.enumOf<SelectedAnalysisMethod>(SelectedAnalysisMethod);
