import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { abilitySchema, type Ability } from "./ability.js";
import { mlMemberAbilitiesSchema, type MlMemberAbilities } from "./ml-member-abilities.js";
import { paymentConfigurationSchema, type PaymentConfiguration } from "./payment-configuration.js";

export type MemberSummary = {
  /**
   * The identifier used to reference members of the collaboration. Currently only supports Amazon
   * Web Services account ID.
   */
  accountId: string;
  /** The status of the member. */
  status: string;
  /** The member's display name. */
  displayName: string;
  /** The abilities granted to the collaboration member. */
  abilities: Ability[];
  mlAbilities?: MlMemberAbilities;
  /** The time when the member was created. */
  createTime: string;
  /** The time the member metadata was last updated. */
  updateTime: string;
  /** The unique ID for the member's associated membership, if present. */
  membershipId?: string;
  /** The unique ARN for the member's associated membership, if present. */
  membershipArn?: string;
  paymentConfiguration: PaymentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberSummarySchema: Schema<MemberSummary> = s.object<MemberSummary>(
  {
    accountId: s.string(),
    status: s.string(),
    displayName: s.string(),
    abilities: s.array(s.lazy(() => abilitySchema)),
    mlAbilities: s.optional(s.lazy(() => mlMemberAbilitiesSchema)),
    createTime: s.string(),
    updateTime: s.string(),
    membershipId: s.optional(s.string()),
    membershipArn: s.optional(s.string()),
    paymentConfiguration: paymentConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
