import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembershipsIdmappingtablesRequestUpdateIdMappingTable = {
  /** A new description for the ID mapping table. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the Amazon Web Services KMS key. */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIdmappingtablesRequestUpdateIdMappingTableSchema: Schema<MembershipsIdmappingtablesRequestUpdateIdMappingTable> =
  s.object<MembershipsIdmappingtablesRequestUpdateIdMappingTable>(
    {
      description: s.optional(s.string()),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
