import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredAudienceModelAssociationSchema,
  type ConfiguredAudienceModelAssociation,
} from "./configured-audience-model-association.js";

export type CreateConfiguredAudienceModelAssociationOutput = {
  configuredAudienceModelAssociation: ConfiguredAudienceModelAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConfiguredAudienceModelAssociationOutputSchema: Schema<CreateConfiguredAudienceModelAssociationOutput> =
  s.object<CreateConfiguredAudienceModelAssociationOutput>(
    {
      configuredAudienceModelAssociation: configuredAudienceModelAssociationSchema,
    },
    { additionalProperties: s.json() },
  );
