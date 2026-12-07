import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The ID namespace type for this ID namespace association. */
export const IdNamespaceType = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type IdNamespaceType = (typeof IdNamespaceType)[keyof typeof IdNamespaceType] | (string & {});

export const idNamespaceTypeSchema: EnumSchema<IdNamespaceType> = s.enumOf<IdNamespaceType>(IdNamespaceType);
