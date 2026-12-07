import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociation = {
  /** A new description for the configured table association. */
  description?: string;
  /** The service will assume this role to access catalog metadata and query the table. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociationSchema: Schema<MembershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociation> =
  s.object<MembershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociation>(
    {
      description: s.optional(s.string()),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
