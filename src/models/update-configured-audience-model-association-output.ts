import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredAudienceModelAssociationSchema,
  type ConfiguredAudienceModelAssociation,
} from "./configured-audience-model-association.js";

export type UpdateConfiguredAudienceModelAssociationOutput = {
  configuredAudienceModelAssociation: ConfiguredAudienceModelAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConfiguredAudienceModelAssociationOutputSchema: Schema<UpdateConfiguredAudienceModelAssociationOutput> =
  s.object<UpdateConfiguredAudienceModelAssociationOutput>(
    {
      configuredAudienceModelAssociation: configuredAudienceModelAssociationSchema,
    },
    { additionalProperties: s.json() },
  );
