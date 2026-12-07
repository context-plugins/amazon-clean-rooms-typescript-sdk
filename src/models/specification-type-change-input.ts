import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of specification for the change. Currently supports MEMBER for member-related changes.
 */
export const SpecificationTypeChangeInput = {
  Member: "MEMBER",
  Collaboration: "COLLABORATION",
} as const;
export type SpecificationTypeChangeInput =
  | (typeof SpecificationTypeChangeInput)[keyof typeof SpecificationTypeChangeInput]
  | (string & {});

export const specificationTypeChangeInputSchema: EnumSchema<SpecificationTypeChangeInput> =
  s.enumOf<SpecificationTypeChangeInput>(SpecificationTypeChangeInput);
