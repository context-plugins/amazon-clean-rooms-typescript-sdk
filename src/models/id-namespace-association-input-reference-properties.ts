import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idNamespaceTypeSchema, type IdNamespaceType } from "./id-namespace-type.js";

export type IdNamespaceAssociationInputReferenceProperties = {
  /** The ID namespace type for this ID namespace association. */
  idNamespaceType: IdNamespaceType;
  /** Defines how ID mapping workflows are supported for this ID namespace association. */
  idMappingWorkflowsSupported: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceAssociationInputReferencePropertiesSchema: Schema<IdNamespaceAssociationInputReferenceProperties> =
  s.object<IdNamespaceAssociationInputReferenceProperties>(
    {
      idNamespaceType: idNamespaceTypeSchema,
      idMappingWorkflowsSupported: s.array(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
