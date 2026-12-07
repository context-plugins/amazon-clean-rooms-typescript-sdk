import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idMappingConfigSchema, type IdMappingConfig } from "./id-mapping-config.js";

export type MembershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociation = {
  /** A new name for the ID namespace association. */
  name?: string;
  /** A new description for the ID namespace association. */
  description?: string;
  idMappingConfig?: IdMappingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociationSchema: Schema<MembershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociation> =
  s.object<MembershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociation>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      idMappingConfig: s.optional(s.lazy(() => idMappingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
