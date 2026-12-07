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

export type IdNamespaceAssociationSummary = {
  /** The unique identifier of the membership resource for this ID namespace association. */
  membershipId: string;
  /**
   * The Amazon Resource Name (ARN) of the membership resource for this ID namespace association.
   */
  membershipArn: string;
  /**
   * The Amazon Resource Name (ARN) of the collaboration that contains this ID namespace
   * association.
   */
  collaborationArn: string;
  /** The unique identifier of the collaboration that contains this ID namespace association. */
  collaborationId: string;
  /** The time at which this ID namespace association was created. */
  createTime: string;
  /** The most recent time at which this ID namespace association has been updated. */
  updateTime: string;
  /** The unique identifier of this ID namespace association. */
  id: string;
  /** The Amazon Resource Name (ARN) of this ID namespace association. */
  arn: string;
  inputReferenceConfig: IdNamespaceAssociationInputReferenceConfig;
  /** The name of the ID namespace association. */
  name: string;
  /** The description of the ID namespace association. */
  description?: string;
  inputReferenceProperties: IdNamespaceAssociationInputReferencePropertiesSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceAssociationSummarySchema: Schema<IdNamespaceAssociationSummary> =
  s.object<IdNamespaceAssociationSummary>(
    {
      membershipId: s.string(),
      membershipArn: s.string(),
      collaborationArn: s.string(),
      collaborationId: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      id: s.string(),
      arn: s.string(),
      inputReferenceConfig: idNamespaceAssociationInputReferenceConfigSchema,
      name: s.string(),
      description: s.optional(s.string()),
      inputReferenceProperties: idNamespaceAssociationInputReferencePropertiesSummarySchema,
    },
    { additionalProperties: s.json() },
  );
