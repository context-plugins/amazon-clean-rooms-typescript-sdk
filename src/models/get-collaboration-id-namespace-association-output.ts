import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationIdNamespaceAssociationSchema,
  type CollaborationIdNamespaceAssociation,
} from "./collaboration-id-namespace-association.js";

export type GetCollaborationIdNamespaceAssociationOutput = {
  collaborationIdNamespaceAssociation: CollaborationIdNamespaceAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCollaborationIdNamespaceAssociationOutputSchema: Schema<GetCollaborationIdNamespaceAssociationOutput> =
  s.object<GetCollaborationIdNamespaceAssociationOutput>(
    {
      collaborationIdNamespaceAssociation: collaborationIdNamespaceAssociationSchema,
    },
    { additionalProperties: s.json() },
  );
