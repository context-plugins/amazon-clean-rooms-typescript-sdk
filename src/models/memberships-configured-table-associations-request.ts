import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsConfiguredTableAssociationsRequest = {
  /**
   * The name of the configured table association. This name is used to query the underlying
   * configured table.
   */
  name: string;
  /** A description for the configured table association. */
  description?: string;
  /**
   * A unique identifier for the configured table to be associated to. Currently accepts a
   * configured table ID.
   */
  configuredTableIdentifier: string;
  /** The service will assume this role to access catalog metadata and query the table. */
  roleArn: string;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsConfiguredTableAssociationsRequestSchema: Schema<MembershipsConfiguredTableAssociationsRequest> =
  s.object<MembershipsConfiguredTableAssociationsRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      configuredTableIdentifier: s.string(),
      roleArn: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
