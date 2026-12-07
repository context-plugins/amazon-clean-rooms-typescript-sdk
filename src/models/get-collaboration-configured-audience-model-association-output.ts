import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationConfiguredAudienceModelAssociationSchema,
  type CollaborationConfiguredAudienceModelAssociation,
} from "./collaboration-configured-audience-model-association.js";

export type GetCollaborationConfiguredAudienceModelAssociationOutput = {
  collaborationConfiguredAudienceModelAssociation: CollaborationConfiguredAudienceModelAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCollaborationConfiguredAudienceModelAssociationOutputSchema: Schema<GetCollaborationConfiguredAudienceModelAssociationOutput> =
  s.object<GetCollaborationConfiguredAudienceModelAssociationOutput>(
    {
      collaborationConfiguredAudienceModelAssociation: collaborationConfiguredAudienceModelAssociationSchema,
    },
    { additionalProperties: s.json() },
  );
