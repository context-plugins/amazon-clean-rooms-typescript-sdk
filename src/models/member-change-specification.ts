import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberAbilitySchema, type MemberAbility } from "./member-ability.js";
import { mlMemberAbilitiesSchema, type MlMemberAbilities } from "./ml-member-abilities.js";
import { paymentConfigurationSchema, type PaymentConfiguration } from "./payment-configuration.js";

export type MemberChangeSpecification = {
  /** The Amazon Web Services account ID of the member to add to the collaboration. */
  accountId: string;
  /**
   * The abilities granted to the collaboration member. These determine what actions the member can
   * perform within the collaboration. The following values are currently not supported: CAN_QUERY
   * and CAN_RUN_JOB. Set the value of memberAbilities to [] to allow a member to contribute data.
   * Set the value of memberAbilities to [CAN_RECEIVE_RESULTS] to allow a member to contribute data
   * and receive results. Set the value of memberAbilities to [CAN_EXPORT_QUERY_ANALYSIS_LOG] so
   * that the member can export the analysis logs for a protected query. Having this ability isn't
   * sufficient on its own: You can expor
   */
  memberAbilities: MemberAbility[];
  mlMemberAbilities?: MlMemberAbilities;
  paymentConfiguration?: PaymentConfiguration;
  /**
   * Specifies the display name that will be shown for this member in the collaboration. While this
   * field is required when inviting new members, it becomes optional when modifying abilities of
   * existing collaboration members.
   */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberChangeSpecificationSchema: Schema<MemberChangeSpecification> =
  s.object<MemberChangeSpecification>(
    {
      accountId: s.string(),
      memberAbilities: s.array(s.lazy(() => memberAbilitySchema)),
      mlMemberAbilities: s.optional(s.lazy(() => mlMemberAbilitiesSchema)),
      paymentConfiguration: s.optional(s.lazy(() => paymentConfigurationSchema)),
      displayName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
