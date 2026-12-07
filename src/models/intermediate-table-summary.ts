import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisRuleTypeWithoutAggregationSchema,
  type AnalysisRuleTypeWithoutAggregation,
} from "./analysis-rule-type-without-aggregation.js";
import {
  statusAwsCleanRoomsServiceIntermediatetablesApiSchema,
  type StatusAwsCleanRoomsServiceIntermediatetablesApi,
} from "./status-aws-clean-rooms-service-intermediatetables-api.js";

export type IntermediateTableSummary = {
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
  /** The time the intermediate table was created. */
  createTime: string;
  /** The time the intermediate table was last updated. */
  updateTime: string;
  /** The current status of the intermediate table. */
  status: StatusAwsCleanRoomsServiceIntermediatetablesApi;
  /** The number of days that populated data is retained before expiring. */
  retentionInDays?: number;
  /** The types of analysis rules associated with the intermediate table. */
  analysisRuleTypes?: AnalysisRuleTypeWithoutAggregation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableSummarySchema: Schema<IntermediateTableSummary> =
  s.object<IntermediateTableSummary>(
    {
      id: s.string(),
      arn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      membershipArn: s.string(),
      membershipId: s.string(),
      collaborationArn: s.string(),
      collaborationId: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      status: statusAwsCleanRoomsServiceIntermediatetablesApiSchema,
      retentionInDays: s.optional(s.int()),
      analysisRuleTypes: s.optional(s.array(s.lazy(() => analysisRuleTypeWithoutAggregationSchema))),
    },
    { additionalProperties: s.json() },
  );
