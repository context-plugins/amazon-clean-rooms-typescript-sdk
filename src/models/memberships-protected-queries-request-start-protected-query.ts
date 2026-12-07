import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigurationSchema, type ComputeConfiguration } from "./compute-configuration.js";
import {
  protectedQueryResultConfigurationSchema,
  type ProtectedQueryResultConfiguration,
} from "./protected-query-result-configuration.js";
import {
  protectedQuerySqlParametersSchema,
  type ProtectedQuerySqlParameters,
} from "./protected-query-sql-parameters.js";

export type MembershipsProtectedQueriesRequestStartProtectedQuery = {
  /** The type of the protected query to be started. */
  type: string;
  sqlParameters: ProtectedQuerySqlParameters;
  resultConfiguration?: ProtectedQueryResultConfiguration;
  /** Exactly one member is set. */
  computeConfiguration?: ComputeConfiguration;
  /** The account ID of the member that pays for the query compute costs. */
  queryComputePayerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsProtectedQueriesRequestStartProtectedQuerySchema: Schema<MembershipsProtectedQueriesRequestStartProtectedQuery> =
  s.object<MembershipsProtectedQueriesRequestStartProtectedQuery>(
    {
      type: s.string(),
      sqlParameters: protectedQuerySqlParametersSchema,
      resultConfiguration: s.optional(s.lazy(() => protectedQueryResultConfigurationSchema)),
      computeConfiguration: s.optional(s.lazy(() => computeConfigurationSchema)),
      queryComputePayerAccountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
