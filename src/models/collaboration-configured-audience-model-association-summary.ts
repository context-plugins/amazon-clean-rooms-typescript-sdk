import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollaborationConfiguredAudienceModelAssociationSummary = {
  /** The Amazon Resource Name (ARN) of the configured audience model association. */
  arn: string;
  /** The time at which the configured audience model association was created. */
  createTime: string;
  /** The identifier of the configured audience model association. */
  id: string;
  /** The name of the configured audience model association. */
  name: string;
  /** The most recent time at which the configured audience model association was updated. */
  updateTime: string;
  /** The unique ARN for the configured audience model's associated collaboration. */
  collaborationArn: string;
  /**
   * A unique identifier for the collaboration that the configured audience model associations
   * belong to. Accepts collaboration ID.
   */
  collaborationId: string;
  /**
   * The identifier used to reference members of the collaboration. Only supports Amazon Web
   * Services account ID.
   */
  creatorAccountId: string;
  /** The description of the configured audience model association. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collaborationConfiguredAudienceModelAssociationSummarySchema: Schema<CollaborationConfiguredAudienceModelAssociationSummary> =
  s.object<CollaborationConfiguredAudienceModelAssociationSummary>(
    {
      arn: s.string(),
      createTime: s.string(),
      id: s.string(),
      name: s.string(),
      updateTime: s.string(),
      collaborationArn: s.string(),
      collaborationId: s.string(),
      creatorAccountId: s.string(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
