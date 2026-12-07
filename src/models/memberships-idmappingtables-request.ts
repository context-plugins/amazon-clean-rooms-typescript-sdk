import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingTableInputReferenceConfigSchema,
  type IdMappingTableInputReferenceConfig,
} from "./id-mapping-table-input-reference-config.js";

export type MembershipsIdmappingtablesRequest = {
  /** A name for the ID mapping table. */
  name: string;
  /** A description of the ID mapping table. */
  description?: string;
  inputReferenceConfig: IdMappingTableInputReferenceConfig;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services KMS key. This value is used to
   * encrypt the mapping table data that is stored by Clean Rooms.
   */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIdmappingtablesRequestSchema: Schema<MembershipsIdmappingtablesRequest> =
  s.object<MembershipsIdmappingtablesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      inputReferenceConfig: idMappingTableInputReferenceConfigSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      kmsKeyArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
