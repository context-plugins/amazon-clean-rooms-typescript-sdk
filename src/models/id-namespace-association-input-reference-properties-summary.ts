import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idNamespaceTypeSchema, type IdNamespaceType } from "./id-namespace-type.js";

export type IdNamespaceAssociationInputReferencePropertiesSummary = {
  /** The ID namespace type for this ID namespace association. */
  idNamespaceType: IdNamespaceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceAssociationInputReferencePropertiesSummarySchema: Schema<IdNamespaceAssociationInputReferencePropertiesSummary> =
  s.object<IdNamespaceAssociationInputReferencePropertiesSummary>(
    {
      idNamespaceType: idNamespaceTypeSchema,
    },
    { additionalProperties: s.json() },
  );
