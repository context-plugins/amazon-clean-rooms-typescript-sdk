import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociation = {
  /** A new description for the configured audience model association. */
  description?: string;
  /** A new name for the configured audience model association. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociationSchema: Schema<MembershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociation> =
  s.object<MembershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociation>(
    {
      description: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
