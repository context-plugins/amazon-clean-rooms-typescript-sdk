import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PopulateIdMappingTableOutput = {
  /** The unique identifier of the mapping job that will populate the ID mapping table. */
  idMappingJobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const populateIdMappingTableOutputSchema: Schema<PopulateIdMappingTableOutput> =
  s.object<PopulateIdMappingTableOutput>(
    {
      idMappingJobId: s.string(),
    },
    { additionalProperties: s.json() },
  );
