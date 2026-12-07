import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfiguredAudienceModelAssociationSummary = {
  /**
   * A unique identifier of the membership that contains the configured audience model association.
   */
  membershipId: string;
  /**
   * The Amazon Resource Name (ARN) of the membership that contains the configured audience model
   * association.
   */
  membershipArn: string;
  /**
   * The Amazon Resource Name (ARN) of the collaboration that contains the configured audience model
   * association.
   */
  collaborationArn: string;
  /** A unique identifier of the collaboration that configured audience model is associated with. */
  collaborationId: string;
  /** The time at which the configured audience model association was created. */
  createTime: string;
  /** The most recent time at which the configured audience model association was updated. */
  updateTime: string;
  /** A unique identifier of the configured audience model association. */
  id: string;
  /** The Amazon Resource Name (ARN) of the configured audience model association. */
  arn: string;
  /** The name of the configured audience model association. */
  name: string;
  /**
   * The Amazon Resource Name (ARN) of the configured audience model that was used for this
   * configured audience model association.
   */
  configuredAudienceModelArn: string;
  /** The description of the configured audience model association. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredAudienceModelAssociationSummarySchema: Schema<ConfiguredAudienceModelAssociationSummary> =
  s.object<ConfiguredAudienceModelAssociationSummary>(
    {
      membershipId: s.string(),
      membershipArn: s.string(),
      collaborationArn: s.string(),
      collaborationId: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      id: s.string(),
      arn: s.string(),
      name: s.string(),
      configuredAudienceModelArn: s.string(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
