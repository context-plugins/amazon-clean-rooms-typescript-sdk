import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalysisSchema = {
  /** The tables referenced in the analysis schema. */
  referencedTables?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisSchemaSchema: Schema<AnalysisSchema> = s.object<AnalysisSchema>(
  {
    referencedTables: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
