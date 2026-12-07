import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  membershipProtectedJobOutputConfigurationSchema,
  type MembershipProtectedJobOutputConfiguration,
} from "./membership-protected-job-output-configuration.js";

export type MembershipProtectedJobResultConfiguration = {
  /** Exactly one member is set. */
  outputConfiguration: MembershipProtectedJobOutputConfiguration;
  /**
   * The unique ARN for an IAM role that is used by Clean Rooms to write protected job results to
   * the result location, given by the member who can receive results.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipProtectedJobResultConfigurationSchema: Schema<MembershipProtectedJobResultConfiguration> =
  s.object<MembershipProtectedJobResultConfiguration>(
    {
      outputConfiguration: membershipProtectedJobOutputConfigurationSchema,
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
