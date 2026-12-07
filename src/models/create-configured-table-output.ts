import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configuredTableSchema, type ConfiguredTable } from "./configured-table.js";

export type CreateConfiguredTableOutput = {
  configuredTable: ConfiguredTable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConfiguredTableOutputSchema: Schema<CreateConfiguredTableOutput> =
  s.object<CreateConfiguredTableOutput>(
    {
      configuredTable: configuredTableSchema,
    },
    { additionalProperties: s.json() },
  );
