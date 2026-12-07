import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of dependency, either direct or indirect. A direct dependency is a table explicitly
 * referenced in the stored query. An indirect dependency is a table referenced through another
 * intermediate table.
 */
export const ParentType = {
  Direct: "DIRECT",
  Indirect: "INDIRECT",
} as const;
export type ParentType = (typeof ParentType)[keyof typeof ParentType] | (string & {});

export const parentTypeSchema: EnumSchema<ParentType> = s.enumOf<ParentType>(ParentType);
