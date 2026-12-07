import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CustomMlMemberAbility = {
  CanReceiveModelOutput: "CAN_RECEIVE_MODEL_OUTPUT",
  CanReceiveInferenceOutput: "CAN_RECEIVE_INFERENCE_OUTPUT",
} as const;
export type CustomMlMemberAbility =
  | (typeof CustomMlMemberAbility)[keyof typeof CustomMlMemberAbility]
  | (string & {});

export const customMlMemberAbilitySchema: EnumSchema<CustomMlMemberAbility> =
  s.enumOf<CustomMlMemberAbility>(CustomMlMemberAbility);
