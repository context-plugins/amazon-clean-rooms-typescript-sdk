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
  configuredTablesRequestUpdateConfiguredTableSchema,
  type ConfiguredTablesRequestUpdateConfiguredTable,
} from "../models/configured-tables-request-update-configured-table.js";
import {
  configuredTablesRequestSchema,
  type ConfiguredTablesRequest,
} from "../models/configured-tables-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createConfiguredTableOutputSchema,
  type CreateConfiguredTableOutput,
} from "../models/create-configured-table-output.js";
import {
  getConfiguredTableOutputSchema,
  type GetConfiguredTableOutput,
} from "../models/get-configured-table-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listConfiguredTablesOutputSchema,
  type ListConfiguredTablesOutput,
} from "../models/list-configured-tables-output.js";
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
  updateConfiguredTableOutputSchema,
  type UpdateConfiguredTableOutput,
} from "../models/update-configured-table-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ConfiguredTables {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Configured Table
   *
   * @remarks
   * Creates a new configured table resource.
   *
   * @returns Success
   *
   * @throws {@link ConfiguredTables.CreateConfiguredTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConfiguredTable(
    request: ConfiguredTables.CreateConfiguredTableRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateConfiguredTableOutput, ConfiguredTables.CreateConfiguredTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/configuredTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configuredTablesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConfiguredTableOutputSchema },
        errorFactory: ConfiguredTables.CreateConfiguredTableError,
      },
      options,
    );
  }

  /**
   * Delete Configured Table
   *
   * @remarks
   * Deletes a configured table.
   *
   * @returns Success
   *
   * @throws {@link ConfiguredTables.DeleteConfiguredTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConfiguredTable(
    request: ConfiguredTables.DeleteConfiguredTableRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ConfiguredTables.DeleteConfiguredTableError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/configuredTables/{configuredTableIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configuredTableIdentifier", value: request.configuredTableIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ConfiguredTables.DeleteConfiguredTableError,
      },
      options,
    );
  }

  /**
   * Get Configured Table
   *
   * @remarks
   * Retrieves a configured table.
   *
   * @returns Success
   *
   * @throws {@link ConfiguredTables.GetConfiguredTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConfiguredTable(
    request: ConfiguredTables.GetConfiguredTableRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConfiguredTableOutput, ConfiguredTables.GetConfiguredTableError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/configuredTables/{configuredTableIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configuredTableIdentifier", value: request.configuredTableIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConfiguredTableOutputSchema },
        errorFactory: ConfiguredTables.GetConfiguredTableError,
      },
      options,
    );
  }

  /**
   * List Configured Tables
   *
   * @remarks
   * Lists configured tables.
   *
   * @returns Success
   *
   * @throws {@link ConfiguredTables.ListConfiguredTablesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConfiguredTables(
    request: ConfiguredTables.ListConfiguredTablesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListConfiguredTablesOutput, ConfiguredTables.ListConfiguredTablesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/configuredTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listConfiguredTablesOutputSchema },
        errorFactory: ConfiguredTables.ListConfiguredTablesError,
      },
      options,
    );
  }

  /**
   * Update Configured Table
   *
   * @remarks
   * Updates a configured table.
   *
   * @returns Success
   *
   * @throws {@link ConfiguredTables.UpdateConfiguredTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConfiguredTable(
    request: ConfiguredTables.UpdateConfiguredTableRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateConfiguredTableOutput, ConfiguredTables.UpdateConfiguredTableError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/configuredTables/{configuredTableIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "configuredTableIdentifier", value: request.configuredTableIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configuredTablesRequestUpdateConfiguredTableSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateConfiguredTableOutputSchema },
        errorFactory: ConfiguredTables.UpdateConfiguredTableError,
      },
      options,
    );
  }
}

export namespace ConfiguredTables {
  export type CreateConfiguredTableRequest = {
    body?: ConfiguredTablesRequest;
  };

  export class CreateConfiguredTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConfiguredTableError> = [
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

  export type DeleteConfiguredTableRequest = {
    /** The unique ID for the configured table to delete. */
    configuredTableIdentifier: string;
  };

  export class DeleteConfiguredTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfiguredTableError> = [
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

  export type GetConfiguredTableRequest = {
    /** The unique ID for the configured table to retrieve. */
    configuredTableIdentifier: string;
  };

  export class GetConfiguredTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfiguredTableError> = [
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

  export type ListConfiguredTablesRequest = {
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a `nextToken` even if the
     * `maxResults` value has not been met.
     */
    maxResults?: number;
  };

  export class ListConfiguredTablesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConfiguredTablesError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateConfiguredTableRequest = {
    /**
     * The identifier for the configured table to update. Currently accepts the configured table ID.
     */
    configuredTableIdentifier: string;
    body?: ConfiguredTablesRequestUpdateConfiguredTable;
  };

  export class UpdateConfiguredTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfiguredTableError> = [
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
}
