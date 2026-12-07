import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PopulateIntermediateTableOutput = {
  /** The identifier for the protected query execution that populated the intermediate table. */
  analysisId: string;
  /** The type of analysis performed to populate the intermediate table. @default "QUERY" */
  analysisType?: "QUERY";
  /** The unique identifier of the version created by this population operation. */
  versionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const populateIntermediateTableOutputSchema: Schema<PopulateIntermediateTableOutput> =
  s.object<PopulateIntermediateTableOutput>(
    {
      analysisId: s.string(),
      analysisType: s.defaulted(s.literal("QUERY"), "QUERY"),
      versionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
