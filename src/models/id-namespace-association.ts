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

export type IdNamespaceAssociation = {
  /** The unique identifier for this ID namespace association. */
  id: string;
  /** The Amazon Resource Name (ARN) of the ID namespace association. */
  arn: string;
  /** The unique identifier of the membership resource for this ID namespace association. */
  membershipId: string;
  /**
   * The Amazon Resource Name (ARN) of the membership resource for this ID namespace association.
   */
  membershipArn: string;
  /** The unique identifier of the collaboration that contains this ID namespace association. */
  collaborationId: string;
  /**
   * The Amazon Resource Name (ARN) of the collaboration that contains this ID namespace
   * association.
   */
  collaborationArn: string;
  /** The name of this ID namespace association. */
  name: string;
  /** The description of the ID namespace association. */
  description?: string;
  /** The time at which the ID namespace association was created. */
  createTime: string;
  /** The most recent time at which the ID namespace association was updated. */
  updateTime: string;
  inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  inputReferenceProperties: IdNamespaceAssociationInputReferenceProperties;
  idMappingConfig?: IdMappingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceAssociationSchema: Schema<IdNamespaceAssociation> = s.object<IdNamespaceAssociation>(
  {
    id: s.string(),
    arn: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    collaborationId: s.string(),
    collaborationArn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    createTime: s.string(),
    updateTime: s.string(),
    inputReferenceConfig: idNamespaceAssociationInputReferenceConfigSchema,
    inputReferenceProperties: idNamespaceAssociationInputReferencePropertiesSchema,
    idMappingConfig: s.optional(s.lazy(() => idMappingConfigSchema)),
  },
  { additionalProperties: s.json() },
);
