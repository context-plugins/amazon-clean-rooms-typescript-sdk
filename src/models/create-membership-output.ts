import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { membershipSchema, type Membership } from "./membership.js";

export type CreateMembershipOutput = {
  membership: Membership;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMembershipOutputSchema: Schema<CreateMembershipOutput> = s.object<CreateMembershipOutput>(
  {
    membership: membershipSchema,
  },
  { additionalProperties: s.json() },
);
