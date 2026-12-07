import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisMethodAwsCleanRoomsServiceOperationsApiSchema,
  type AnalysisMethodAwsCleanRoomsServiceOperationsApi,
} from "./analysis-method-aws-clean-rooms-service-operations-api.js";
import {
  analysisRuleTypeAwsCleanRoomsServiceOperationsApiSchema,
  type AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi,
} from "./analysis-rule-type-aws-clean-rooms-service-operations-api.js";
import { columnSchema, type Column } from "./column.js";
import { schemaStatusDetailSchema, type SchemaStatusDetail } from "./schema-status-detail.js";
import { schemaTypePropertiesSchema, type SchemaTypeProperties } from "./schema-type-properties.js";
import { selectedAnalysisMethodSchema, type SelectedAnalysisMethod } from "./selected-analysis-method.js";
import { typeSchemaSchema, type TypeSchema } from "./type-schema.js";

export type SchemaModel = {
  /** The columns for the relation that this schema represents. */
  columns: Column[];
  /** The partition keys for the dataset underlying this schema. */
  partitionKeys: Column[];
  /**
   * The analysis rule types that are associated with the schema. Currently, only one entry is
   * present.
   */
  analysisRuleTypes: AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi[];
  /**
   * The analysis method for the schema. DIRECT_QUERY allows SQL queries to be run directly on this
   * table. DIRECT_JOB allows PySpark jobs to be run directly on this table. MULTIPLE allows both
   * SQL queries and PySpark jobs to be run directly on this table.
   */
  analysisMethod?: AnalysisMethodAwsCleanRoomsServiceOperationsApi;
  /** The selected analysis methods for the schema. */
  selectedAnalysisMethods?: SelectedAnalysisMethod[];
  /** The unique account ID for the Amazon Web Services account that owns the schema. */
  creatorAccountId: string;
  /**
   * A name for the schema. The schema relation is referred to by this name when queried by a
   * protected query.
   */
  name: string;
  /** The unique ID for the collaboration that the schema belongs to. */
  collaborationId: string;
  /** The unique Amazon Resource Name (ARN) for the collaboration that the schema belongs to. */
  collaborationArn: string;
  /** A description for the schema. */
  description: string;
  /** The time at which the schema was created. */
  createTime: string;
  /** The most recent time at which the schema was updated. */
  updateTime: string;
  /** The type of schema. */
  type: TypeSchema;
  /** Details about the status of the schema. Currently, only one entry is present. */
  schemaStatusDetails: SchemaStatusDetail[];
  /** The Amazon Resource Name (ARN) of the schema resource. */
  resourceArn?: string;
  /** Exactly one member is set. */
  schemaTypeProperties?: SchemaTypeProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaModelSchema: Schema<SchemaModel> = s.object<SchemaModel>(
  {
    columns: s.array(s.lazy(() => columnSchema)),
    partitionKeys: s.array(s.lazy(() => columnSchema)),
    analysisRuleTypes: s.array(s.lazy(() => analysisRuleTypeAwsCleanRoomsServiceOperationsApiSchema)),
    analysisMethod: s.optional(s.lazy(() => analysisMethodAwsCleanRoomsServiceOperationsApiSchema)),
    selectedAnalysisMethods: s.optional(s.array(s.lazy(() => selectedAnalysisMethodSchema))),
    creatorAccountId: s.string(),
    name: s.string(),
    collaborationId: s.string(),
    collaborationArn: s.string(),
    description: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    type: typeSchemaSchema,
    schemaStatusDetails: s.array(s.lazy(() => schemaStatusDetailSchema)),
    resourceArn: s.optional(s.string()),
    schemaTypeProperties: s.optional(s.lazy(() => schemaTypePropertiesSchema)),
  },
  { additionalProperties: s.json() },
);
