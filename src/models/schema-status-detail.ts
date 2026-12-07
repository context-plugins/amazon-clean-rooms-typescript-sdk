import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisRuleTypeSchemaStatusDetailSchema,
  type AnalysisRuleTypeSchemaStatusDetail,
} from "./analysis-rule-type-schema-status-detail.js";
import { analysisTypeSchema, type AnalysisType } from "./analysis-type.js";
import { configurationSchema, type Configuration } from "./configuration.js";
import { schemaStatusReasonSchema, type SchemaStatusReason } from "./schema-status-reason.js";
import {
  statusSchemaStatusDetailSchema,
  type StatusSchemaStatusDetail,
} from "./status-schema-status-detail.js";

export type SchemaStatusDetail = {
  /** The status of the schema, indicating if it is ready to query. */
  status: StatusSchemaStatusDetail;
  /** The reasons why the schema status is set to its current state. */
  reasons?: SchemaStatusReason[];
  /** The analysis rule type for which the schema status has been evaluated. */
  analysisRuleType?: AnalysisRuleTypeSchemaStatusDetail;
  /** The configuration details of the schema analysis rule for the given type. */
  configurations?: Configuration[];
  /**
   * The type of analysis that can be performed on the schema. A schema can have an analysisType of
   * DIRECT_ANALYSIS, ADDITIONAL_ANALYSIS_FOR_AUDIENCE_GENERATION, or both.
   */
  analysisType: AnalysisType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaStatusDetailSchema: Schema<SchemaStatusDetail> = s.object<SchemaStatusDetail>(
  {
    status: statusSchemaStatusDetailSchema,
    reasons: s.optional(s.array(s.lazy(() => schemaStatusReasonSchema))),
    analysisRuleType: s.optional(s.lazy(() => analysisRuleTypeSchemaStatusDetailSchema)),
    configurations: s.optional(s.array(s.lazy(() => configurationSchema))),
    analysisType: analysisTypeSchema,
  },
  { additionalProperties: s.json() },
);
