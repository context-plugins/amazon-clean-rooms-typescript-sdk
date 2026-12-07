import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Configuration = {
  DifferentialPrivacy: "DIFFERENTIAL_PRIVACY",
} as const;
export type Configuration = (typeof Configuration)[keyof typeof Configuration] | (string & {});

export const configurationSchema: EnumSchema<Configuration> = s.enumOf<Configuration>(Configuration);
