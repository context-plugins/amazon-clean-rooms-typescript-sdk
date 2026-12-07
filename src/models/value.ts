import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The effective additional analyses setting inherited from parent tables. */
export const Value = {
  Allowed: "ALLOWED",
  Required: "REQUIRED",
  NotAllowed: "NOT_ALLOWED",
} as const;
export type Value = (typeof Value)[keyof typeof Value] | (string & {});

export const valueSchema: EnumSchema<Value> = s.enumOf<Value>(Value);
