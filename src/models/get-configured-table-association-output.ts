import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredTableAssociationSchema,
  type ConfiguredTableAssociation,
} from "./configured-table-association.js";

export type GetConfiguredTableAssociationOutput = {
  configuredTableAssociation: ConfiguredTableAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConfiguredTableAssociationOutputSchema: Schema<GetConfiguredTableAssociationOutput> =
  s.object<GetConfiguredTableAssociationOutput>(
    {
      configuredTableAssociation: configuredTableAssociationSchema,
    },
    { additionalProperties: s.json() },
  );
