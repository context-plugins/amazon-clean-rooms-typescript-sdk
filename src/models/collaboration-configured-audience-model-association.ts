import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollaborationConfiguredAudienceModelAssociation = {
  /** The identifier of the configured audience model association. */
  id: string;
  /** The Amazon Resource Name (ARN) of the configured audience model association. */
  arn: string;
  /**
   * A unique identifier for the collaboration that the configured audience model associations
   * belong to. Accepts collaboration ID.
   */
  collaborationId: string;
  /** The unique ARN for the configured audience model's associated collaboration. */
  collaborationArn: string;
  /** The Amazon Resource Name (ARN) of the configure audience model. */
  configuredAudienceModelArn: string;
  /** The name of the configured audience model association. */
  name: string;
  /** The description of the configured audience model association. */
  description?: string;
  /**
   * The identifier used to reference members of the collaboration. Only supports Amazon Web
   * Services account ID.
   */
  creatorAccountId: string;
  /** The time at which the configured audience model association was created. */
  createTime: string;
  /** The most recent time at which the configured audience model association was updated. */
  updateTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationConfiguredAudienceModelAssociationSchema: Schema<CollaborationConfiguredAudienceModelAssociation> =
  s.object<CollaborationConfiguredAudienceModelAssociation>(
    {
      id: s.string(),
      arn: s.string(),
      collaborationId: s.string(),
      collaborationArn: s.string(),
      configuredAudienceModelArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      creatorAccountId: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
