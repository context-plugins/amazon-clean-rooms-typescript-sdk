import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisRuleTypeWithoutAggregationSchema,
  type AnalysisRuleTypeWithoutAggregation,
} from "./analysis-rule-type-without-aggregation.js";
import { childResourceSchema, type ChildResource } from "./child-resource.js";
import {
  intermediateTableActiveVersionSchema,
  type IntermediateTableActiveVersion,
} from "./intermediate-table-active-version.js";
import {
  intermediateTableDependencySchema,
  type IntermediateTableDependency,
} from "./intermediate-table-dependency.js";
import { intermediateTableSchemaSchema, type IntermediateTableSchema } from "./intermediate-table-schema.js";
import {
  populationAnalysisConfigurationSchema,
  type PopulationAnalysisConfiguration,
} from "./population-analysis-configuration.js";
import {
  statusAwsCleanRoomsServiceIntermediatetablesApiSchema,
  type StatusAwsCleanRoomsServiceIntermediatetablesApi,
} from "./status-aws-clean-rooms-service-intermediatetables-api.js";

export type IntermediateTable = {
  /** The unique identifier of the intermediate table. */
  id: string;
  /** The Amazon Resource Name (ARN) of the intermediate table. */
  arn: string;
  /** The name of the intermediate table. */
  name: string;
  /** The description of the intermediate table. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the membership that contains the intermediate table. */
  membershipArn: string;
  /** The unique identifier of the membership that contains the intermediate table. */
  membershipId: string;
  /** The Amazon Resource Name (ARN) of the collaboration that contains the intermediate table. */
  collaborationArn: string;
  /** The unique identifier of the collaboration that contains the intermediate table. */
  collaborationId: string;
  /** The child resources that depend on this intermediate table. */
  childResources?: ChildResource[];
  /** The time the intermediate table was created. */
  createTime: string;
  /** The time the intermediate table was last updated. */
  updateTime: string;
  /** The current status of the intermediate table. */
  status: StatusAwsCleanRoomsServiceIntermediatetablesApi;
  /** The reason for the current status of the intermediate table. */
  statusReason?: string;
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt the intermediate table data. */
  kmsKeyArn?: string;
  /** Exactly one member is set. */
  populationAnalysisConfiguration: PopulationAnalysisConfiguration;
  /** The number of days that populated data is retained before expiring. */
  retentionInDays?: number;
  /** The list of base tables that this intermediate table depends on. */
  tableDependencies?: IntermediateTableDependency[];
  intermediateTableVersion?: IntermediateTableActiveVersion;
  /** The types of analysis rules associated with the intermediate table. */
  analysisRuleTypes?: AnalysisRuleTypeWithoutAggregation[];
  schema?: IntermediateTableSchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableSchema: Schema<IntermediateTable> = s.object<IntermediateTable>(
  {
    id: s.string(),
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    membershipArn: s.string(),
    membershipId: s.string(),
    collaborationArn: s.string(),
    collaborationId: s.string(),
    childResources: s.optional(s.array(s.lazy(() => childResourceSchema))),
    createTime: s.string(),
    updateTime: s.string(),
    status: statusAwsCleanRoomsServiceIntermediatetablesApiSchema,
    statusReason: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
    populationAnalysisConfiguration: populationAnalysisConfigurationSchema,
    retentionInDays: s.optional(s.int()),
    tableDependencies: s.optional(s.array(s.lazy(() => intermediateTableDependencySchema))),
    intermediateTableVersion: s.optional(s.lazy(() => intermediateTableActiveVersionSchema)),
    analysisRuleTypes: s.optional(s.array(s.lazy(() => analysisRuleTypeWithoutAggregationSchema))),
    schema: s.optional(s.lazy(() => intermediateTableSchemaSchema)),
  },
  { additionalProperties: s.json() },
);
