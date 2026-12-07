import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the input source of the ID mapping table. */
export const TypeAwsCleanRoomsServiceIdmappingtablesApi = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type TypeAwsCleanRoomsServiceIdmappingtablesApi =
  | (typeof TypeAwsCleanRoomsServiceIdmappingtablesApi)[keyof typeof TypeAwsCleanRoomsServiceIdmappingtablesApi]
  | (string & {});

export const typeAwsCleanRoomsServiceIdmappingtablesApiSchema: EnumSchema<TypeAwsCleanRoomsServiceIdmappingtablesApi> =
  s.enumOf<TypeAwsCleanRoomsServiceIdmappingtablesApi>(TypeAwsCleanRoomsServiceIdmappingtablesApi);
