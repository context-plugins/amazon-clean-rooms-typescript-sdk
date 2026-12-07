import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The additional analyses setting defined on the parent table. */
export const ValueInheritedAdditionalAnalysesSource = {
  Allowed: "ALLOWED",
  Required: "REQUIRED",
  NotAllowed: "NOT_ALLOWED",
} as const;
export type ValueInheritedAdditionalAnalysesSource =
  | (typeof ValueInheritedAdditionalAnalysesSource)[keyof typeof ValueInheritedAdditionalAnalysesSource]
  | (string & {});

export const valueInheritedAdditionalAnalysesSourceSchema: EnumSchema<ValueInheritedAdditionalAnalysesSource> =
  s.enumOf<ValueInheritedAdditionalAnalysesSource>(ValueInheritedAdditionalAnalysesSource);
