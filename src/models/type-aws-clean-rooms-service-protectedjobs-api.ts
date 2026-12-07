import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The worker compute configuration type. */
export const TypeAwsCleanRoomsServiceProtectedjobsApi = {
  Cr1X: "CR.1X",
  Cr4X: "CR.4X",
} as const;
export type TypeAwsCleanRoomsServiceProtectedjobsApi =
  | (typeof TypeAwsCleanRoomsServiceProtectedjobsApi)[keyof typeof TypeAwsCleanRoomsServiceProtectedjobsApi]
  | (string & {});

export const typeAwsCleanRoomsServiceProtectedjobsApiSchema: EnumSchema<TypeAwsCleanRoomsServiceProtectedjobsApi> =
  s.enumOf<TypeAwsCleanRoomsServiceProtectedjobsApi>(TypeAwsCleanRoomsServiceProtectedjobsApi);
