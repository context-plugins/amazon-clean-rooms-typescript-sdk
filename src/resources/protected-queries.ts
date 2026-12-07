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
  getProtectedQueryOutputSchema,
  type GetProtectedQueryOutput,
} from "../models/get-protected-query-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listProtectedQueriesOutputSchema,
  type ListProtectedQueriesOutput,
} from "../models/list-protected-queries-output.js";
import {
  membershipsProtectedQueriesRequestStartProtectedQuerySchema,
  type MembershipsProtectedQueriesRequestStartProtectedQuery,
} from "../models/memberships-protected-queries-request-start-protected-query.js";
import {
  membershipsProtectedQueriesRequestSchema,
  type MembershipsProtectedQueriesRequest,
} from "../models/memberships-protected-queries-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startProtectedQueryOutputSchema,
  type StartProtectedQueryOutput,
} from "../models/start-protected-query-output.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateProtectedQueryOutputSchema,
  type UpdateProtectedQueryOutput,
} from "../models/update-protected-query-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ProtectedQueries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Protected Query
   *
   * @remarks
   * Returns query processing metadata.
   *
   * @returns Success
   *
   * @throws {@link ProtectedQueries.GetProtectedQueryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getProtectedQuery(
    request: ProtectedQueries.GetProtectedQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProtectedQueryOutput, ProtectedQueries.GetProtectedQueryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/protectedQueries/{protectedQueryIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          { name: "protectedQueryIdentifier", value: request.protectedQueryIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getProtectedQueryOutputSchema },
        errorFactory: ProtectedQueries.GetProtectedQueryError,
      },
      options,
    );
  }

  /**
   * List Protected Queries
   *
   * @remarks
   * Lists protected queries, sorted by the most recent query.
   *
   * @returns Success
   *
   * @throws {@link ProtectedQueries.ListProtectedQueriesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProtectedQueries(
    request: ProtectedQueries.ListProtectedQueriesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProtectedQueriesOutput, ProtectedQueries.ListProtectedQueriesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/protectedQueries"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [
          { name: "status", value: request.status, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProtectedQueriesOutputSchema },
        errorFactory: ProtectedQueries.ListProtectedQueriesError,
      },
      options,
    );
  }

  /**
   * Start Protected Query
   *
   * @remarks
   * Creates a protected query that is started by Clean Rooms.
   *
   * @returns Success
   *
   * @throws {@link ProtectedQueries.StartProtectedQueryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startProtectedQuery(
    request: ProtectedQueries.StartProtectedQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<StartProtectedQueryOutput, ProtectedQueries.StartProtectedQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/protectedQueries"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsProtectedQueriesRequestStartProtectedQuerySchema)),
        },
      },
      {
        success: { kind: "json", schema: startProtectedQueryOutputSchema },
        errorFactory: ProtectedQueries.StartProtectedQueryError,
      },
      options,
    );
  }

  /**
   * Update Protected Query
   *
   * @remarks
   * Updates the processing of a currently running query.
   *
   * @returns Success
   *
   * @throws {@link ProtectedQueries.UpdateProtectedQueryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProtectedQuery(
    request: ProtectedQueries.UpdateProtectedQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProtectedQueryOutput, ProtectedQueries.UpdateProtectedQueryError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/protectedQueries/{protectedQueryIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          { name: "protectedQueryIdentifier", value: request.protectedQueryIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsProtectedQueriesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProtectedQueryOutputSchema },
        errorFactory: ProtectedQueries.UpdateProtectedQueryError,
      },
      options,
    );
  }
}

export namespace ProtectedQueries {
  export type GetProtectedQueryRequest = {
    /** The identifier for a membership in a protected query instance. */
    membershipIdentifier: string;
    /** The identifier for a protected query instance. */
    protectedQueryIdentifier: string;
  };

  export class GetProtectedQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProtectedQueryError> = [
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

  export type ListProtectedQueriesRequest = {
    /** The identifier for the membership in the collaboration. */
    membershipIdentifier: string;
    /** A filter on the status of the protected query. */
    status?: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a `nextToken` even if the
     * `maxResults` value has not been met.
     */
    maxResults?: number;
  };

  export class ListProtectedQueriesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProtectedQueriesError> = [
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

  export type StartProtectedQueryRequest = {
    /**
     * A unique identifier for the membership to run this query against. Currently accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    body?: MembershipsProtectedQueriesRequestStartProtectedQuery;
  };

  export class StartProtectedQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartProtectedQueryError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateProtectedQueryRequest = {
    /** The identifier for a member of a protected query instance. */
    membershipIdentifier: string;
    /** The identifier for a protected query instance. */
    protectedQueryIdentifier: string;
    body?: MembershipsProtectedQueriesRequest;
  };

  export class UpdateProtectedQueryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProtectedQueryError> = [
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
