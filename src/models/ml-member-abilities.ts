import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customMlMemberAbilitySchema, type CustomMlMemberAbility } from "./custom-ml-member-ability.js";

export type MlMemberAbilities = {
  /** The custom ML member abilities for a collaboration member. */
  customMlMemberAbilities: CustomMlMemberAbility[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mlMemberAbilitiesSchema: Schema<MlMemberAbilities> = s.object<MlMemberAbilities>(
  {
    customMlMemberAbilities: s.array(s.lazy(() => customMlMemberAbilitySchema)),
    _keysMap: {
      customMlMemberAbilities: "customMLMemberAbilities",
    },
  },
  { additionalProperties: s.json() },
);
