import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsConfiguredaudiencemodelassociationsRequest = {
  /** A unique identifier for the configured audience model that you want to associate. */
  configuredAudienceModelArn: string;
  /** The name of the configured audience model association. */
  configuredAudienceModelAssociationName: string;
  /**
   * When TRUE, indicates that the resource policy for the configured audience model resource being
   * associated is configured for Clean Rooms to manage permissions related to the given
   * collaboration. When FALSE, indicates that the configured audience model resource owner will
   * manage permissions related to the given collaboration. Setting this to TRUE requires you to
   * have permissions to create, update, and delete the resource policy for the cleanrooms-ml
   * resource when you call the DeleteConfiguredAudienceModelAssociation resource. In addition, if
   * you are the collaboration creator and specify TRUE, yo
   */
  manageResourcePolicies: boolean;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  /** A description of the configured audience model association. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsConfiguredaudiencemodelassociationsRequestSchema: Schema<MembershipsConfiguredaudiencemodelassociationsRequest> =
  s.object<MembershipsConfiguredaudiencemodelassociationsRequest>(
    {
      configuredAudienceModelArn: s.string(),
      configuredAudienceModelAssociationName: s.string(),
      manageResourcePolicies: s.boolean(),
      tags: s.optional(s.record(s.string(), s.string())),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
