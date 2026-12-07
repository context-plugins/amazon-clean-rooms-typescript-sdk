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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createIntermediateTableOutputSchema,
  type CreateIntermediateTableOutput,
} from "../models/create-intermediate-table-output.js";
import {
  getIntermediateTableOutputSchema,
  type GetIntermediateTableOutput,
} from "../models/get-intermediate-table-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listIntermediateTablesOutputSchema,
  type ListIntermediateTablesOutput,
} from "../models/list-intermediate-tables-output.js";
import {
  membershipsIntermediateTablesRequestUpdateIntermediateTableSchema,
  type MembershipsIntermediateTablesRequestUpdateIntermediateTable,
} from "../models/memberships-intermediate-tables-request-update-intermediate-table.js";
import {
  membershipsIntermediateTablesRequestSchema,
  type MembershipsIntermediateTablesRequest,
} from "../models/memberships-intermediate-tables-request.js";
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
  updateIntermediateTableOutputSchema,
  type UpdateIntermediateTableOutput,
} from "../models/update-intermediate-table-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Intermediatetables {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Intermediate Table
   *
   * @remarks
   * Creates an intermediate table in a membership. The intermediate table is owned by the member
   * with the CAN_QUERY ability. To populate the table with results, use PopulateIntermediateTable.
   *
   * @returns Success
   *
   * @throws {@link Intermediatetables.CreateIntermediateTableError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIntermediateTable(
    request: Intermediatetables.CreateIntermediateTableRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateIntermediateTableOutput, Intermediatetables.CreateIntermediateTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/intermediateTables"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsIntermediateTablesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIntermediateTableOutputSchema },
        errorFactory: Intermediatetables.CreateIntermediateTableError,
      },
      options,
    );
  }

  /**
   * Delete Intermediate Table
   *
   * @remarks
   * Deletes an intermediate table. The delete is idempotent. Only the intermediate table owner can
   * call this operation.
   *
   * @returns Success
   *
   * @throws {@link Intermediatetables.DeleteIntermediateTableError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIntermediateTable(
    request: Intermediatetables.DeleteIntermediateTableRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Intermediatetables.DeleteIntermediateTableError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}",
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
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Intermediatetables.DeleteIntermediateTableError,
      },
      options,
    );
  }

  /**
   * Get Intermediate Table
   *
   * @remarks
   * Retrieves an intermediate table. Returns the full details of the intermediate table, including
   * schema, table dependencies, inherited constraints, child resources, and status. Only the
   * intermediate table owner can call this operation.
   *
   * @returns Success
   *
   * @throws {@link Intermediatetables.GetIntermediateTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIntermediateTable(
    request: Intermediatetables.GetIntermediateTableRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIntermediateTableOutput, Intermediatetables.GetIntermediateTableError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "intermediateTableIdentifier",
            value: request.intermediateTableIdentifier,
            schema: s.string(),
          },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIntermediateTableOutputSchema },
        errorFactory: Intermediatetables.GetIntermediateTableError,
      },
      options,
    );
  }

  /**
   * List Intermediate Tables
   *
   * @remarks
   * Lists intermediate tables owned by the caller in a membership. We recommend using pagination to
   * ensure that the operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link Intermediatetables.ListIntermediateTablesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIntermediateTables(
    request: Intermediatetables.ListIntermediateTablesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIntermediateTablesOutput, Intermediatetables.ListIntermediateTablesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/intermediateTables"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIntermediateTablesOutputSchema },
        errorFactory: Intermediatetables.ListIntermediateTablesError,
      },
      options,
    );
  }

  /**
   * Update Intermediate Table
   *
   * @remarks
   * Updates an intermediate table. You can update the description, KMS key ARN, and column types of
   * existing columns. Only the intermediate table owner can call this operation.
   *
   * @returns Success
   *
   * @throws {@link Intermediatetables.UpdateIntermediateTableError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIntermediateTable(
    request: Intermediatetables.UpdateIntermediateTableRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateIntermediateTableOutput, Intermediatetables.UpdateIntermediateTableError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "intermediateTableIdentifier",
            value: request.intermediateTableIdentifier,
            schema: s.string(),
          },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsIntermediateTablesRequestUpdateIntermediateTableSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateIntermediateTableOutputSchema },
        errorFactory: Intermediatetables.UpdateIntermediateTableError,
      },
      options,
    );
  }
}

export namespace Intermediatetables {
  export type CreateIntermediateTableRequest = {
    /** The unique identifier of the membership where the intermediate table is created. */
    membershipIdentifier: string;
    body?: MembershipsIntermediateTablesRequest;
  };

  export class CreateIntermediateTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIntermediateTableError> = [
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

  export type DeleteIntermediateTableRequest = {
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
    /** The unique identifier of the intermediate table to delete. */
    intermediateTableIdentifier: string;
  };

  export class DeleteIntermediateTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntermediateTableError> = [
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

  export type GetIntermediateTableRequest = {
    /** The unique identifier of the intermediate table to retrieve. */
    intermediateTableIdentifier: string;
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
  };

  export class GetIntermediateTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntermediateTableError> = [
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

  export type ListIntermediateTablesRequest = {
    /** The unique identifier of the membership for which to list intermediate tables. */
    membershipIdentifier: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a nextToken even if the
     * maxResults value has not been met.
     */
    maxResults?: number;
  };

  export class ListIntermediateTablesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIntermediateTablesError> = [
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

  export type UpdateIntermediateTableRequest = {
    /** The unique identifier of the intermediate table to update. */
    intermediateTableIdentifier: string;
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
    body?: MembershipsIntermediateTablesRequestUpdateIntermediateTable;
  };

  export class UpdateIntermediateTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIntermediateTableError> = [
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
}
