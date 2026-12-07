import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdMappingConfig = {
  /**
   * An indicator as to whether you can use your column as a dimension column in the ID mapping
   * table (TRUE) or not (FALSE). Default is FALSE.
   */
  allowUseAsDimensionColumn: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingConfigSchema: Schema<IdMappingConfig> = s.object<IdMappingConfig>(
  {
    allowUseAsDimensionColumn: s.boolean(),
  },
  { additionalProperties: s.json() },
);
