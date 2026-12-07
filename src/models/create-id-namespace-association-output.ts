import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idNamespaceAssociationSchema, type IdNamespaceAssociation } from "./id-namespace-association.js";

export type CreateIdNamespaceAssociationOutput = {
  idNamespaceAssociation: IdNamespaceAssociation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIdNamespaceAssociationOutputSchema: Schema<CreateIdNamespaceAssociationOutput> =
  s.object<CreateIdNamespaceAssociationOutput>(
    {
      idNamespaceAssociation: idNamespaceAssociationSchema,
    },
    { additionalProperties: s.json() },
  );
