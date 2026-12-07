import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisMethodSchemaSummarySchema,
  type AnalysisMethodSchemaSummary,
} from "./analysis-method-schema-summary.js";
import {
  analysisRuleTypeAwsCleanRoomsServiceOperationsApiSchema,
  type AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi,
} from "./analysis-rule-type-aws-clean-rooms-service-operations-api.js";
import { selectedAnalysisMethodSchema, type SelectedAnalysisMethod } from "./selected-analysis-method.js";
import { typeSchemaSummarySchema, type TypeSchemaSummary } from "./type-schema-summary.js";

export type SchemaSummary = {
  /** The name for the schema object. */
  name: string;
  /** The type of schema object. */
  type: TypeSchemaSummary;
  /** The unique account ID for the Amazon Web Services account that owns the schema. */
  creatorAccountId: string;
  /** The time the schema object was created. */
  createTime: string;
  /** The time the schema object was last updated. */
  updateTime: string;
  /** The unique ID for the collaboration that the schema belongs to. */
  collaborationId: string;
  /** The unique ARN for the collaboration that the schema belongs to. */
  collaborationArn: string;
  /** The types of analysis rules that are associated with this schema object. */
  analysisRuleTypes: AnalysisRuleTypeAwsCleanRoomsServiceOperationsApi[];
  /**
   * The analysis method for the associated schema. DIRECT_QUERY allows SQL queries to be run
   * directly on this table. DIRECT_JOB allows PySpark jobs to be run directly on this table.
   * MULTIPLE allows both SQL queries and PySpark jobs to be run directly on this table.
   */
  analysisMethod?: AnalysisMethodSchemaSummary;
  /** The Amazon Resource Name (ARN) of the schema summary resource. */
  resourceArn?: string;
  /** The selected analysis methods for the schema. */
  selectedAnalysisMethods?: SelectedAnalysisMethod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaSummarySchema: Schema<SchemaSummary> = s.object<SchemaSummary>(
  {
    name: s.string(),
    type: typeSchemaSummarySchema,
    creatorAccountId: s.string(),
    createTime: s.string(),
    updateTime: s.string(),
    collaborationId: s.string(),
    collaborationArn: s.string(),
    analysisRuleTypes: s.array(s.lazy(() => analysisRuleTypeAwsCleanRoomsServiceOperationsApiSchema)),
    analysisMethod: s.optional(s.lazy(() => analysisMethodSchemaSummarySchema)),
    resourceArn: s.optional(s.string()),
    selectedAnalysisMethods: s.optional(s.array(s.lazy(() => selectedAnalysisMethodSchema))),
  },
  { additionalProperties: s.json() },
);
