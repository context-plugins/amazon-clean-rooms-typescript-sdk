import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the validation. */
export const StatusAwsCleanRoomsServiceAnalysistemplatesApi = {
  Valid: "VALID",
  Invalid: "INVALID",
  UnableToValidate: "UNABLE_TO_VALIDATE",
} as const;
export type StatusAwsCleanRoomsServiceAnalysistemplatesApi =
  | (typeof StatusAwsCleanRoomsServiceAnalysistemplatesApi)[keyof typeof StatusAwsCleanRoomsServiceAnalysistemplatesApi]
  | (string & {});

export const statusAwsCleanRoomsServiceAnalysistemplatesApiSchema: EnumSchema<StatusAwsCleanRoomsServiceAnalysistemplatesApi> =
  s.enumOf<StatusAwsCleanRoomsServiceAnalysistemplatesApi>(StatusAwsCleanRoomsServiceAnalysistemplatesApi);
