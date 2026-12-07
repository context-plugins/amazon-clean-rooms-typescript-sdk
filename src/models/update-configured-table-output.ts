import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configuredTableSchema, type ConfiguredTable } from "./configured-table.js";

export type UpdateConfiguredTableOutput = {
  configuredTable: ConfiguredTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConfiguredTableOutputSchema: Schema<UpdateConfiguredTableOutput> =
  s.object<UpdateConfiguredTableOutput>(
    {
      configuredTable: configuredTableSchema,
    },
    { additionalProperties: s.json() },
  );
