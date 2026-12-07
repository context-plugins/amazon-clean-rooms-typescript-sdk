import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  analysisRuleTypeVariantUrhsjbSchema,
  type AnalysisRuleTypeVariantUrhsjb,
} from "../models/analysis-rule-type-variant-urhsjb.js";
import {
  analysisRuleTypeWithoutAggregationSchema,
  type AnalysisRuleTypeWithoutAggregation,
} from "../models/analysis-rule-type-without-aggregation.js";
import {
  configuredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRuleSchema,
  type ConfiguredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRule,
} from "../models/configured-tables-analysis-rule-request-update-configured-table-analysis-rule.js";
import {
  configuredTablesAnalysisRuleRequestSchema,
  type ConfiguredTablesAnalysisRuleRequest,
} from "../models/configured-tables-analysis-rule-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createConfiguredTableAnalysisRuleOutputSchema,
  type CreateConfiguredTableAnalysisRuleOutput,
} from "../models/create-configured-table-analysis-rule-output.js";
import {
  createConfiguredTableAssociationAnalysisRuleOutputSchema,
  type CreateConfiguredTableAssociationAnalysisRuleOutput,
} from "../models/create-configured-table-association-analysis-rule-output.js";
import {
  createIntermediateTableAnalysisRuleOutputSchema,
  type CreateIntermediateTableAnalysisRuleOutput,
} from "../models/create-intermediate-table-analysis-rule-output.js";
import {
  getConfiguredTableAnalysisRuleOutputSchema,
  type GetConfiguredTableAnalysisRuleOutput,
} from "../models/get-configured-table-analysis-rule-output.js";
import {
  getConfiguredTableAssociationAnalysisRuleOutputSchema,
  type GetConfiguredTableAssociationAnalysisRuleOutput,
} from "../models/get-configured-table-association-analysis-rule-output.js";
import {
  getIntermediateTableAnalysisRuleOutputSchema,
  type GetIntermediateTableAnalysisRuleOutput,
} from "../models/get-intermediate-table-analysis-rule-output.js";
import {
  getSchemaAnalysisRuleOutputSchema,
  type GetSchemaAnalysisRuleOutput,
} from "../models/get-schema-analysis-rule-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  membershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequestSchema,
  type MembershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequest,
} from "../models/memberships-configured-table-associations-analysis-rule-analysis-rule-type-request.js";
import {
  membershipsConfiguredTableAssociationsAnalysisRuleRequestSchema,
  type MembershipsConfiguredTableAssociationsAnalysisRuleRequest,
} from "../models/memberships-configured-table-associations-analysis-rule-request.js";
import {
  membershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequestSchema,
  type MembershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequest,
} from "../models/memberships-intermediate-tables-analysis-rule-analysis-rule-type-request.js";
import {
  membershipsIntermediateTablesAnalysisRuleRequestSchema,
  type MembershipsIntermediateTablesAnalysisRuleRequest,
} from "../models/memberships-intermediate-tables-analysis-rule-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  typeGetSchemaAnalysisRuleSchema,
  type TypeGetSchemaAnalysisRule,
} from "../models/type-get-schema-analysis-rule.js";
import {
  updateConfiguredTableAnalysisRuleOutputSchema,
  type UpdateConfiguredTableAnalysisRuleOutput,
} from "../models/update-configured-table-analysis-rule-output.js";
import {
  updateConfiguredTableAssociationAnalysisRuleOutputSchema,
  type UpdateConfiguredTableAssociationAnalysisRuleOutput,
} from "../models/update-configured-table-association-analysis-rule-output.js";
import {
  updateIntermediateTableAnalysisRuleOutputSchema,
  type UpdateIntermediateTableAnalysisRuleOutput,
} from "../models/update-intermediate-table-analysis-rule-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class AnalysisruleApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Configured Table Analysis Rule
   *
   * @remarks
   * Creates a new analysis rule for a configured table. Currently, only one analysis rule can be
   * created for a given configured table.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.CreateConfiguredTableAnalysisRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConfiguredTableAnalysisRule(
    request: AnalysisruleApi.CreateConfiguredTableAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateConfiguredTableAnalysisRuleOutput,
    AnalysisruleApi.CreateConfiguredTableAnalysisRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/configuredTables/{configuredTableIdentifier}/analysisRule"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configuredTableIdentifier", value: request.configuredTableIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configuredTablesAnalysisRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConfiguredTableAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.CreateConfiguredTableAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Create Configured Table Association Analysis Rule
   *
   * @remarks
   * Creates a new analysis rule for an associated configured table.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConfiguredTableAssociationAnalysisRule(
    request: AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateConfiguredTableAssociationAnalysisRuleOutput,
    AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}/analysisRule",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "configuredTableAssociationIdentifier",
            value: request.configuredTableAssociationIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsConfiguredTableAssociationsAnalysisRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConfiguredTableAssociationAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Create Intermediate Table Analysis Rule
   *
   * @remarks
   * Creates an analysis rule for an intermediate table. Only the CUSTOM analysis rule type is
   * supported. Only the intermediate table owner can call this operation.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.CreateIntermediateTableAnalysisRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIntermediateTableAnalysisRule(
    request: AnalysisruleApi.CreateIntermediateTableAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateIntermediateTableAnalysisRuleOutput,
    AnalysisruleApi.CreateIntermediateTableAnalysisRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/analysisRule",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "intermediateTableIdentifier",
            value: request.intermediateTableIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsIntermediateTablesAnalysisRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIntermediateTableAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.CreateIntermediateTableAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Delete Configured Table Analysis Rule
   *
   * @remarks
   * Deletes a configured table analysis rule.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConfiguredTableAnalysisRule(
    request: AnalysisruleApi.DeleteConfiguredTableAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/configuredTables/{configuredTableIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configuredTableIdentifier", value: request.configuredTableIdentifier, schema: s.string() },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeVariantUrhsjbSchema,
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Delete Configured Table Association Analysis Rule
   *
   * @remarks
   * Deletes an analysis rule for a configured table association.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConfiguredTableAssociationAnalysisRule(
    request: AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "configuredTableAssociationIdentifier",
            value: request.configuredTableAssociationIdentifier,
            schema: s.string(),
          },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeVariantUrhsjbSchema,
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Delete Intermediate Table Analysis Rule
   *
   * @remarks
   * Deletes an analysis rule from an intermediate table. After the analysis rule is deleted, the
   * intermediate table becomes unqueryable until a new analysis rule is attached. Only the
   * intermediate table owner can call this operation.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIntermediateTableAnalysisRule(
    request: AnalysisruleApi.DeleteIntermediateTableAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "intermediateTableIdentifier",
            value: request.intermediateTableIdentifier,
            schema: s.string(),
          },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeWithoutAggregationSchema,
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Get Configured Table Analysis Rule
   *
   * @remarks
   * Retrieves a configured table analysis rule.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.GetConfiguredTableAnalysisRuleError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConfiguredTableAnalysisRule(
    request: AnalysisruleApi.GetConfiguredTableAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConfiguredTableAnalysisRuleOutput, AnalysisruleApi.GetConfiguredTableAnalysisRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/configuredTables/{configuredTableIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configuredTableIdentifier", value: request.configuredTableIdentifier, schema: s.string() },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeVariantUrhsjbSchema,
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConfiguredTableAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.GetConfiguredTableAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Get Configured Table Association Analysis Rule
   *
   * @remarks
   * Retrieves the analysis rule for a configured table association.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConfiguredTableAssociationAnalysisRule(
    request: AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetConfiguredTableAssociationAnalysisRuleOutput,
    AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "configuredTableAssociationIdentifier",
            value: request.configuredTableAssociationIdentifier,
            schema: s.string(),
          },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeVariantUrhsjbSchema,
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConfiguredTableAssociationAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Get Intermediate Table Analysis Rule
   *
   * @remarks
   * Retrieves the analysis rule for an intermediate table.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.GetIntermediateTableAnalysisRuleError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIntermediateTableAnalysisRule(
    request: AnalysisruleApi.GetIntermediateTableAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetIntermediateTableAnalysisRuleOutput,
    AnalysisruleApi.GetIntermediateTableAnalysisRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "intermediateTableIdentifier",
            value: request.intermediateTableIdentifier,
            schema: s.string(),
          },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeWithoutAggregationSchema,
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIntermediateTableAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.GetIntermediateTableAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Get Schema Analysis Rule
   *
   * @remarks
   * Retrieves a schema analysis rule.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.GetSchemaAnalysisRuleError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSchemaAnalysisRule(
    request: AnalysisruleApi.GetSchemaAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSchemaAnalysisRuleOutput, AnalysisruleApi.GetSchemaAnalysisRuleError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/schemas/{name}/analysisRule/{type}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
          { name: "type", value: request.type, schema: typeGetSchemaAnalysisRuleSchema },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSchemaAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.GetSchemaAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Update Configured Table Analysis Rule
   *
   * @remarks
   * Updates a configured table analysis rule.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConfiguredTableAnalysisRule(
    request: AnalysisruleApi.UpdateConfiguredTableAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateConfiguredTableAnalysisRuleOutput,
    AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/configuredTables/{configuredTableIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configuredTableIdentifier", value: request.configuredTableIdentifier, schema: s.string() },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeVariantUrhsjbSchema,
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => configuredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRuleSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateConfiguredTableAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Update Configured Table Association Analysis Rule
   *
   * @remarks
   * Updates the analysis rule for a configured table association.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConfiguredTableAssociationAnalysisRule(
    request: AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateConfiguredTableAssociationAnalysisRuleOutput,
    AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "configuredTableAssociationIdentifier",
            value: request.configuredTableAssociationIdentifier,
            schema: s.string(),
          },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeVariantUrhsjbSchema,
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => membershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateConfiguredTableAssociationAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError,
      },
      options,
    );
  }

  /**
   * Update Intermediate Table Analysis Rule
   *
   * @remarks
   * Updates the analysis rule policy for an intermediate table. Only the intermediate table owner
   * can call this operation.
   *
   * @returns Success
   *
   * @throws {@link AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIntermediateTableAnalysisRule(
    request: AnalysisruleApi.UpdateIntermediateTableAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateIntermediateTableAnalysisRuleOutput,
    AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/analysisRule/{analysisRuleType}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "intermediateTableIdentifier",
            value: request.intermediateTableIdentifier,
            schema: s.string(),
          },
          {
            name: "analysisRuleType",
            value: request.analysisRuleType,
            schema: analysisRuleTypeWithoutAggregationSchema,
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => membershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateIntermediateTableAnalysisRuleOutputSchema },
        errorFactory: AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError,
      },
      options,
    );
  }
}

export namespace AnalysisruleApi {
  export type CreateConfiguredTableAnalysisRuleRequest = {
    /**
     * The identifier for the configured table to create the analysis rule for. Currently accepts
     * the configured table ID.
     */
    configuredTableIdentifier: string;
    body?: ConfiguredTablesAnalysisRuleRequest;
  };

  export class CreateConfiguredTableAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConfiguredTableAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateConfiguredTableAssociationAnalysisRuleRequest = {
    /**
     * A unique identifier for the membership that the configured table association belongs to.
     * Currently accepts the membership ID.
     */
    membershipIdentifier: string;
    /**
     * The unique ID for the configured table association. Currently accepts the configured table
     * association ID.
     */
    configuredTableAssociationIdentifier: string;
    body?: MembershipsConfiguredTableAssociationsAnalysisRuleRequest;
  };

  export class CreateConfiguredTableAssociationAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConfiguredTableAssociationAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateIntermediateTableAnalysisRuleRequest = {
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
    /** The unique identifier of the intermediate table for which to create the analysis rule. */
    intermediateTableIdentifier: string;
    body?: MembershipsIntermediateTablesAnalysisRuleRequest;
  };

  export class CreateIntermediateTableAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIntermediateTableAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteConfiguredTableAnalysisRuleRequest = {
    /**
     * The unique identifier for the configured table that the analysis rule applies to. Currently
     * accepts the configured table ID.
     */
    configuredTableIdentifier: string;
    /**
     * The analysis rule type to be deleted. Configured table analysis rules are uniquely identified
     * by their configured table identifier and analysis rule type.
     */
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb;
  };

  export class DeleteConfiguredTableAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfiguredTableAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteConfiguredTableAssociationAnalysisRuleRequest = {
    /**
     * A unique identifier for the membership that the configured table association belongs to.
     * Currently accepts the membership ID.
     */
    membershipIdentifier: string;
    /**
     * The identiﬁer for the conﬁgured table association that's related to the analysis rule that
     * you want to delete.
     */
    configuredTableAssociationIdentifier: string;
    /** The type of the analysis rule that you want to delete. */
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb;
  };

  export class DeleteConfiguredTableAssociationAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfiguredTableAssociationAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteIntermediateTableAnalysisRuleRequest = {
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
    /** The unique identifier of the intermediate table from which to delete the analysis rule. */
    intermediateTableIdentifier: string;
    /** The type of analysis rule to delete. Currently, only CUSTOM is supported. */
    analysisRuleType: AnalysisRuleTypeWithoutAggregation;
  };

  export class DeleteIntermediateTableAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntermediateTableAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetConfiguredTableAnalysisRuleRequest = {
    /**
     * The unique identifier for the configured table to retrieve. Currently accepts the configured
     * table ID.
     */
    configuredTableIdentifier: string;
    /**
     * The analysis rule to be retrieved. Configured table analysis rules are uniquely identified by
     * their configured table identifier and analysis rule type.
     */
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb;
  };

  export class GetConfiguredTableAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfiguredTableAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetConfiguredTableAssociationAnalysisRuleRequest = {
    /**
     * A unique identifier for the membership that the configured table association belongs to.
     * Currently accepts the membership ID.
     */
    membershipIdentifier: string;
    /** The identiﬁer for the conﬁgured table association that's related to the analysis rule. */
    configuredTableAssociationIdentifier: string;
    /** The type of analysis rule that you want to retrieve. */
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb;
  };

  export class GetConfiguredTableAssociationAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfiguredTableAssociationAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetIntermediateTableAnalysisRuleRequest = {
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
    /** The unique identifier of the intermediate table for which to retrieve the analysis rule. */
    intermediateTableIdentifier: string;
    /** The type of analysis rule to retrieve. Currently, only CUSTOM is supported. */
    analysisRuleType: AnalysisRuleTypeWithoutAggregation;
  };

  export class GetIntermediateTableAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntermediateTableAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetSchemaAnalysisRuleRequest = {
    /**
     * A unique identifier for the collaboration that the schema belongs to. Currently accepts a
     * collaboration ID.
     */
    collaborationIdentifier: string;
    /** The name of the schema to retrieve the analysis rule for. */
    name: string;
    /**
     * The type of the schema analysis rule to retrieve. Schema analysis rules are uniquely
     * identified by a combination of the collaboration, the schema name, and their type.
     */
    type: TypeGetSchemaAnalysisRule;
  };

  export class GetSchemaAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSchemaAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateConfiguredTableAnalysisRuleRequest = {
    /**
     * The unique identifier for the configured table that the analysis rule applies to. Currently
     * accepts the configured table ID.
     */
    configuredTableIdentifier: string;
    /**
     * The analysis rule type to be updated. Configured table analysis rules are uniquely identified
     * by their configured table identifier and analysis rule type.
     */
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb;
    body?: ConfiguredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRule;
  };

  export class UpdateConfiguredTableAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfiguredTableAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateConfiguredTableAssociationAnalysisRuleRequest = {
    /**
     * A unique identifier for the membership that the configured table association belongs to.
     * Currently accepts the membership ID.
     */
    membershipIdentifier: string;
    /** The identifier for the configured table association to update. */
    configuredTableAssociationIdentifier: string;
    /** The analysis rule type that you want to update. */
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb;
    body?: MembershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequest;
  };

  export class UpdateConfiguredTableAssociationAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfiguredTableAssociationAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateIntermediateTableAnalysisRuleRequest = {
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
    /** The unique identifier of the intermediate table for which to update the analysis rule. */
    intermediateTableIdentifier: string;
    /** The type of analysis rule to update. Currently, only CUSTOM is supported. */
    analysisRuleType: AnalysisRuleTypeWithoutAggregation;
    body?: MembershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequest;
  };

  export class UpdateIntermediateTableAnalysisRuleError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIntermediateTableAnalysisRuleError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
