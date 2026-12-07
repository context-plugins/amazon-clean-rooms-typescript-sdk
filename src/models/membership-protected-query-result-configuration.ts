import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipProtectedQueryOutputConfigurationSchema,
  type MembershipProtectedQueryOutputConfiguration,
} from "./membership-protected-query-output-configuration.js";

export type MembershipProtectedQueryResultConfiguration = {
  /** Exactly one member is set. */
  outputConfiguration: MembershipProtectedQueryOutputConfiguration;
  /**
   * The unique ARN for an IAM role that is used by Clean Rooms to write protected query results to
   * the result location, given by the member who can receive results.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipProtectedQueryResultConfigurationSchema: Schema<MembershipProtectedQueryResultConfiguration> =
  s.object<MembershipProtectedQueryResultConfiguration>(
    {
      outputConfiguration: membershipProtectedQueryOutputConfigurationSchema,
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
