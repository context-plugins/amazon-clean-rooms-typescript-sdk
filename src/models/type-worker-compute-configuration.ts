import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The worker compute configuration type. */
export const TypeWorkerComputeConfiguration = {
  Cr1X: "CR.1X",
  Cr4X: "CR.4X",
  Cr8X: "CR.8X",
} as const;
export type TypeWorkerComputeConfiguration =
  | (typeof TypeWorkerComputeConfiguration)[keyof typeof TypeWorkerComputeConfiguration]
  | (string & {});

export const typeWorkerComputeConfigurationSchema: EnumSchema<TypeWorkerComputeConfiguration> =
  s.enumOf<TypeWorkerComputeConfiguration>(TypeWorkerComputeConfiguration);
