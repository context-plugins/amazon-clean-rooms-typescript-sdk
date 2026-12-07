import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberAbilitySchema, type MemberAbility } from "./member-ability.js";
import {
  membershipPaymentConfigurationSchema,
  type MembershipPaymentConfiguration,
} from "./membership-payment-configuration.js";
import { mlMemberAbilitiesSchema, type MlMemberAbilities } from "./ml-member-abilities.js";

export type MembershipSummary = {
  /** The unique ID for the membership's collaboration. */
  id: string;
  /** The unique ARN for the membership. */
  arn: string;
  /** The unique ARN for the membership's associated collaboration. */
  collaborationArn: string;
  /** The unique ID for the membership's collaboration. */
  collaborationId: string;
  /**
   * The identifier of the Amazon Web Services principal that created the collaboration. Currently
   * only supports Amazon Web Services account ID.
   */
  collaborationCreatorAccountId: string;
  /** The display name of the collaboration creator. */
  collaborationCreatorDisplayName: string;
  /** The name for the membership's collaboration. */
  collaborationName: string;
  /** The time when the membership was created. */
  createTime: string;
  /** The time the membership metadata was last updated. */
  updateTime: string;
  /** The status of the membership. */
  status: string;
  /** The abilities granted to the collaboration member. */
  memberAbilities: MemberAbility[];
  mlMemberAbilities?: MlMemberAbilities;
  paymentConfiguration: MembershipPaymentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipSummarySchema: Schema<MembershipSummary> = s.object<MembershipSummary>(
  {
    id: s.string(),
    arn: s.string(),
    collaborationArn: s.string(),
    collaborationId: s.string(),
    collaborationCreatorAccountId: s.string(),
    collaborationCreatorDisplayName: s.string(),
    collaborationName: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    status: s.string(),
    memberAbilities: s.array(s.lazy(() => memberAbilitySchema)),
    mlMemberAbilities: s.optional(s.lazy(() => mlMemberAbilitiesSchema)),
    paymentConfiguration: membershipPaymentConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
