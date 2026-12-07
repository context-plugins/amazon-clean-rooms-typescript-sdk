import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  idMappingTableInputReferenceConfigSchema,
  type IdMappingTableInputReferenceConfig,
} from "./id-mapping-table-input-reference-config.js";

export type IdMappingTableSummary = {
  /** The Amazon Resource Name (ARN) of the collaboration that contains this ID mapping table. */
  collaborationArn: string;
  /** The unique identifier of the collaboration that contains this ID mapping table. */
  collaborationId: string;
  /** The unique identifier of the membership resource for this ID mapping table. */
  membershipId: string;
  /** The Amazon Resource Name (ARN) of the membership resource for this ID mapping table. */
  membershipArn: string;
  /** The time at which this ID mapping table was created. */
  createTime: string;
  /** The most recent time at which this ID mapping table was updated. */
  updateTime: string;
  /** The unique identifier of this ID mapping table. */
  id: string;
  /** The Amazon Resource Name (ARN) of this ID mapping table. */
  arn: string;
  /** The description of this ID mapping table. */
  description?: string;
  inputReferenceConfig: IdMappingTableInputReferenceConfig;
  /** The name of this ID mapping table. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingTableSummarySchema: Schema<IdMappingTableSummary> = s.object<IdMappingTableSummary>(
  {
    collaborationArn: s.string(),
    collaborationId: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    id: s.string(),
    arn: s.string(),
    description: s.optional(s.string()),
    inputReferenceConfig: idMappingTableInputReferenceConfigSchema,
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
