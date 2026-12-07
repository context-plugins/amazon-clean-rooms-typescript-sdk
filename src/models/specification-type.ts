import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of specification for this change. */
export const SpecificationType = {
  Member: "MEMBER",
  Collaboration: "COLLABORATION",
} as const;
export type SpecificationType = (typeof SpecificationType)[keyof typeof SpecificationType] | (string & {});

export const specificationTypeSchema: EnumSchema<SpecificationType> =
  s.enumOf<SpecificationType>(SpecificationType);
