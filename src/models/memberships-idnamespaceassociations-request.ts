import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idMappingConfigSchema, type IdMappingConfig } from "./id-mapping-config.js";
import {
  idNamespaceAssociationInputReferenceConfigSchema,
  type IdNamespaceAssociationInputReferenceConfig,
} from "./id-namespace-association-input-reference-config.js";

export type MembershipsIdnamespaceassociationsRequest = {
  inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  /** The name for the ID namespace association. */
  name: string;
  /** The description of the ID namespace association. */
  description?: string;
  idMappingConfig?: IdMappingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIdnamespaceassociationsRequestSchema: Schema<MembershipsIdnamespaceassociationsRequest> =
  s.object<MembershipsIdnamespaceassociationsRequest>(
    {
      inputReferenceConfig: idNamespaceAssociationInputReferenceConfigSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      name: s.string(),
      description: s.optional(s.string()),
      idMappingConfig: s.optional(s.lazy(() => idMappingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
