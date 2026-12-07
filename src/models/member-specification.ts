import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberAbilitySchema, type MemberAbility } from "./member-ability.js";
import { mlMemberAbilitiesSchema, type MlMemberAbilities } from "./ml-member-abilities.js";
import { paymentConfigurationSchema, type PaymentConfiguration } from "./payment-configuration.js";

export type MemberSpecification = {
  /**
   * The identifier used to reference members of the collaboration. Currently only supports Amazon
   * Web Services account ID.
   */
  accountId: string;
  /** The abilities granted to the collaboration member. */
  memberAbilities: MemberAbility[];
  mlMemberAbilities?: MlMemberAbilities;
  /** The member's display name. */
  displayName: string;
  paymentConfiguration?: PaymentConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberSpecificationSchema: Schema<MemberSpecification> = s.object<MemberSpecification>(
  {
    accountId: s.string(),
    memberAbilities: s.array(s.lazy(() => memberAbilitySchema)),
    mlMemberAbilities: s.optional(s.lazy(() => mlMemberAbilitiesSchema)),
    displayName: s.string(),
    paymentConfiguration: s.optional(s.lazy(() => paymentConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
