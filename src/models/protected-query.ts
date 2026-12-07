import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigurationSchema, type ComputeConfiguration } from "./compute-configuration.js";
import {
  differentialPrivacyParametersSchema,
  type DifferentialPrivacyParameters,
} from "./differential-privacy-parameters.js";
import { protectedQueryErrorSchema, type ProtectedQueryError } from "./protected-query-error.js";
import {
  protectedQueryResultConfigurationSchema,
  type ProtectedQueryResultConfiguration,
} from "./protected-query-result-configuration.js";
import { protectedQueryResultSchema, type ProtectedQueryResult } from "./protected-query-result.js";
import {
  protectedQuerySqlParametersSchema,
  type ProtectedQuerySqlParameters,
} from "./protected-query-sql-parameters.js";
import {
  protectedQueryStatisticsSchema,
  type ProtectedQueryStatistics,
} from "./protected-query-statistics.js";

export type ProtectedQuery = {
  /** The identifier for a protected query instance. */
  id: string;
  /** The identifier for the membership. */
  membershipId: string;
  /** The ARN of the membership. */
  membershipArn: string;
  /** The time at which the protected query was created. */
  createTime: string;
  sqlParameters?: ProtectedQuerySqlParameters;
  /** The status of the query. */
  status: string;
  resultConfiguration?: ProtectedQueryResultConfiguration;
  statistics?: ProtectedQueryStatistics;
  result?: ProtectedQueryResult;
  error?: ProtectedQueryError;
  differentialPrivacy?: DifferentialPrivacyParameters;
  /** Exactly one member is set. */
  computeConfiguration?: ComputeConfiguration;
  /** The account ID of the member that pays for the query compute costs. */
  queryComputePayerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQuerySchema: Schema<ProtectedQuery> = s.object<ProtectedQuery>(
  {
    id: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    createTime: s.string(),
    sqlParameters: s.optional(s.lazy(() => protectedQuerySqlParametersSchema)),
    status: s.string(),
    resultConfiguration: s.optional(s.lazy(() => protectedQueryResultConfigurationSchema)),
    statistics: s.optional(s.lazy(() => protectedQueryStatisticsSchema)),
    result: s.optional(s.lazy(() => protectedQueryResultSchema)),
    error: s.optional(s.lazy(() => protectedQueryErrorSchema)),
    differentialPrivacy: s.optional(s.lazy(() => differentialPrivacyParametersSchema)),
    computeConfiguration: s.optional(s.lazy(() => computeConfigurationSchema)),
    queryComputePayerAccountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
