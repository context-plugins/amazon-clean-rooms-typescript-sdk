import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfiguredAudienceModelAssociation = {
  /** A unique identifier of the configured audience model association. */
  id: string;
  /** The Amazon Resource Name (ARN) of the configured audience model association. */
  arn: string;
  /**
   * The Amazon Resource Name (ARN) of the configured audience model that was used for this
   * configured audience model association.
   */
  configuredAudienceModelArn: string;
  /**
   * A unique identifier for the membership that contains this configured audience model
   * association.
   */
  membershipId: string;
  /**
   * The Amazon Resource Name (ARN) of the membership that contains this configured audience model
   * association.
   */
  membershipArn: string;
  /**
   * A unique identifier of the collaboration that contains this configured audience model
   * association.
   */
  collaborationId: string;
  /**
   * The Amazon Resource Name (ARN) of the collaboration that contains this configured audience
   * model association.
   */
  collaborationArn: string;
  /** The name of the configured audience model association. */
  name: string;
  /**
   * When TRUE, indicates that the resource policy for the configured audience model resource being
   * associated is configured for Clean Rooms to manage permissions related to the given
   * collaboration. When FALSE, indicates that the configured audience model resource owner will
   * manage permissions related to the given collaboration.
   */
  manageResourcePolicies: boolean;
  /** The description of the configured audience model association. */
  description?: string;
  /** The time at which the configured audience model association was created. */
  createTime: string;
  /** The most recent time at which the configured audience model association was updated. */
  updateTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredAudienceModelAssociationSchema: Schema<ConfiguredAudienceModelAssociation> =
  s.object<ConfiguredAudienceModelAssociation>(
    {
      id: s.string(),
      arn: s.string(),
      configuredAudienceModelArn: s.string(),
      membershipId: s.string(),
      membershipArn: s.string(),
      collaborationId: s.string(),
      collaborationArn: s.string(),
      name: s.string(),
      manageResourcePolicies: s.boolean(),
      description: s.optional(s.string()),
      createTime: s.string(),
      updateTime: s.string(),
    },
    { additionalProperties: s.json() },
  );
