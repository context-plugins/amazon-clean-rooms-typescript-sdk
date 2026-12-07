import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { childResourceSchema, type ChildResource } from "./child-resource.js";
import {
  idMappingTableInputReferenceConfigSchema,
  type IdMappingTableInputReferenceConfig,
} from "./id-mapping-table-input-reference-config.js";
import {
  idMappingTableInputReferencePropertiesSchema,
  type IdMappingTableInputReferenceProperties,
} from "./id-mapping-table-input-reference-properties.js";

export type IdMappingTable = {
  /** The unique identifier of the ID mapping table. */
  id: string;
  /** The Amazon Resource Name (ARN) of the ID mapping table. */
  arn: string;
  inputReferenceConfig: IdMappingTableInputReferenceConfig;
  /** The unique identifier of the membership resource for the ID mapping table. */
  membershipId: string;
  /** The Amazon Resource Name (ARN) of the membership resource for the ID mapping table. */
  membershipArn: string;
  /** The unique identifier of the collaboration that contains this ID mapping table. */
  collaborationId: string;
  /** The Amazon Resource Name (ARN) of the collaboration that contains this ID mapping table. */
  collaborationArn: string;
  /** The description of the ID mapping table. */
  description?: string;
  /** The name of the ID mapping table. */
  name: string;
  /** The time at which the ID mapping table was created. */
  createTime: string;
  /** The most recent time at which the ID mapping table was updated. */
  updateTime: string;
  inputReferenceProperties: IdMappingTableInputReferenceProperties;
  /** The Amazon Resource Name (ARN) of the Amazon Web Services KMS key. */
  kmsKeyArn?: string;
  /** The child resources that depend on this ID mapping table. */
  childResources?: ChildResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingTableSchema: Schema<IdMappingTable> = s.object<IdMappingTable>(
  {
    id: s.string(),
    arn: s.string(),
    inputReferenceConfig: idMappingTableInputReferenceConfigSchema,
    membershipId: s.string(),
    membershipArn: s.string(),
    collaborationId: s.string(),
    collaborationArn: s.string(),
    description: s.optional(s.string()),
    name: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    inputReferenceProperties: idMappingTableInputReferencePropertiesSchema,
    kmsKeyArn: s.optional(s.string()),
    childResources: s.optional(s.array(s.lazy(() => childResourceSchema))),
  },
  { additionalProperties: s.json() },
);
