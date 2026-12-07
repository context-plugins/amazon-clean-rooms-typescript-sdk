import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idNamespaceAssociationInputReferenceConfigSchema,
  type IdNamespaceAssociationInputReferenceConfig,
} from "./id-namespace-association-input-reference-config.js";
import {
  idNamespaceAssociationInputReferencePropertiesSummarySchema,
  type IdNamespaceAssociationInputReferencePropertiesSummary,
} from "./id-namespace-association-input-reference-properties-summary.js";

export type CollaborationIdNamespaceAssociationSummary = {
  /** The Amazon Resource Name (ARN) of the collaboration ID namespace association. */
  arn: string;
  /** The time at which the collaboration ID namespace association was created. */
  createTime: string;
  /** The unique identifier of the collaboration ID namespace association. */
  id: string;
  /** The most recent time at which the collaboration ID namespace association was updated. */
  updateTime: string;
  /**
   * The Amazon Resource Name (ARN) of the collaboration that contains this collaboration ID
   * namespace association.
   */
  collaborationArn: string;
  /**
   * The unique identifier of the collaboration that contains this collaboration ID namespace
   * association.
   */
  collaborationId: string;
  /** The Amazon Web Services account that created this collaboration ID namespace association. */
  creatorAccountId: string;
  inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  /** The name of the collaboration ID namespace association. */
  name: string;
  /** The description of the collaboration ID namepsace association. */
  description?: string;
  inputReferenceProperties: IdNamespaceAssociationInputReferencePropertiesSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationIdNamespaceAssociationSummarySchema: Schema<CollaborationIdNamespaceAssociationSummary> =
  s.object<CollaborationIdNamespaceAssociationSummary>(
    {
      arn: s.string(),
      createTime: s.string(),
      id: s.string(),
      updateTime: s.string(),
      collaborationArn: s.string(),
      collaborationId: s.string(),
      creatorAccountId: s.string(),
      inputReferenceConfig: idNamespaceAssociationInputReferenceConfigSchema,
      name: s.string(),
      description: s.optional(s.string()),
      inputReferenceProperties: idNamespaceAssociationInputReferencePropertiesSummarySchema,
    },
    { additionalProperties: s.json() },
  );
