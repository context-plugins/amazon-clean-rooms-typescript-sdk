import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idMappingConfigSchema, type IdMappingConfig } from "./id-mapping-config.js";
import {
  idNamespaceAssociationInputReferenceConfigSchema,
  type IdNamespaceAssociationInputReferenceConfig,
} from "./id-namespace-association-input-reference-config.js";
import {
  idNamespaceAssociationInputReferencePropertiesSchema,
  type IdNamespaceAssociationInputReferenceProperties,
} from "./id-namespace-association-input-reference-properties.js";

export type CollaborationIdNamespaceAssociation = {
  /** The unique identifier of the collaboration ID namespace association. */
  id: string;
  /** The Amazon Resource Name (ARN) of the collaboration ID namespace association. */
  arn: string;
  /**
   * The unique identifier of the collaboration that contains the collaboration ID namespace
   * association.
   */
  collaborationId: string;
  /**
   * The Amazon Resource Name (ARN) of the collaboration that contains the collaboration ID
   * namespace association.
   */
  collaborationArn: string;
  /** The name of the collaboration ID namespace association. */
  name: string;
  /** The description of the collaboration ID namespace association. */
  description?: string;
  /**
   * The unique identifier of the Amazon Web Services account that created the collaboration ID
   * namespace association.
   */
  creatorAccountId: string;
  /** The time at which the collaboration ID namespace association was created. */
  createTime: string;
  /** The most recent time at which the collaboration ID namespace was updated. */
  updateTime: string;
  inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  inputReferenceProperties: IdNamespaceAssociationInputReferenceProperties;
  idMappingConfig?: IdMappingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationIdNamespaceAssociationSchema: Schema<CollaborationIdNamespaceAssociation> =
  s.object<CollaborationIdNamespaceAssociation>(
    {
      id: s.string(),
      arn: s.string(),
      collaborationId: s.string(),
      collaborationArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      creatorAccountId: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      inputReferenceConfig: idNamespaceAssociationInputReferenceConfigSchema,
      inputReferenceProperties: idNamespaceAssociationInputReferencePropertiesSchema,
      idMappingConfig: s.optional(s.lazy(() => idMappingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
