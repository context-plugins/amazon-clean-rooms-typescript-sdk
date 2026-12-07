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
  createIdMappingTableOutputSchema,
  type CreateIdMappingTableOutput,
} from "../models/create-id-mapping-table-output.js";
import {
  getIdMappingTableOutputSchema,
  type GetIdMappingTableOutput,
} from "../models/get-id-mapping-table-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listIdMappingTablesOutputSchema,
  type ListIdMappingTablesOutput,
} from "../models/list-id-mapping-tables-output.js";
import {
  membershipsIdmappingtablesRequestUpdateIdMappingTableSchema,
  type MembershipsIdmappingtablesRequestUpdateIdMappingTable,
} from "../models/memberships-idmappingtables-request-update-id-mapping-table.js";
import {
  membershipsIdmappingtablesRequestSchema,
  type MembershipsIdmappingtablesRequest,
} from "../models/memberships-idmappingtables-request.js";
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
  updateIdMappingTableOutputSchema,
  type UpdateIdMappingTableOutput,
} from "../models/update-id-mapping-table-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Idmappingtables {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Id Mapping Table
   *
   * @remarks
   * Creates an ID mapping table.
   *
   * @returns Success
   *
   * @throws {@link Idmappingtables.CreateIdMappingTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIdMappingTable(
    request: Idmappingtables.CreateIdMappingTableRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateIdMappingTableOutput, Idmappingtables.CreateIdMappingTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/idmappingtables"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsIdmappingtablesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIdMappingTableOutputSchema },
        errorFactory: Idmappingtables.CreateIdMappingTableError,
      },
      options,
    );
  }

  /**
   * Delete Id Mapping Table
   *
   * @remarks
   * Deletes an ID mapping table.
   *
   * @returns Success
   *
   * @throws {@link Idmappingtables.DeleteIdMappingTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIdMappingTable(
    request: Idmappingtables.DeleteIdMappingTableRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Idmappingtables.DeleteIdMappingTableError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/idmappingtables/{idMappingTableIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "idMappingTableIdentifier", value: request.idMappingTableIdentifier, schema: s.string() },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Idmappingtables.DeleteIdMappingTableError,
      },
      options,
    );
  }

  /**
   * Get Id Mapping Table
   *
   * @remarks
   * Retrieves an ID mapping table.
   *
   * @returns Success
   *
   * @throws {@link Idmappingtables.GetIdMappingTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIdMappingTable(
    request: Idmappingtables.GetIdMappingTableRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIdMappingTableOutput, Idmappingtables.GetIdMappingTableError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/idmappingtables/{idMappingTableIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "idMappingTableIdentifier", value: request.idMappingTableIdentifier, schema: s.string() },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIdMappingTableOutputSchema },
        errorFactory: Idmappingtables.GetIdMappingTableError,
      },
      options,
    );
  }

  /**
   * List Id Mapping Tables
   *
   * @remarks
   * Returns a list of ID mapping tables.
   *
   * @returns Success
   *
   * @throws {@link Idmappingtables.ListIdMappingTablesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIdMappingTables(
    request: Idmappingtables.ListIdMappingTablesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIdMappingTablesOutput, Idmappingtables.ListIdMappingTablesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/idmappingtables"),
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
        success: { kind: "json", schema: listIdMappingTablesOutputSchema },
        errorFactory: Idmappingtables.ListIdMappingTablesError,
      },
      options,
    );
  }

  /**
   * Update Id Mapping Table
   *
   * @remarks
   * Provides the details that are necessary to update an ID mapping table.
   *
   * @returns Success
   *
   * @throws {@link Idmappingtables.UpdateIdMappingTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIdMappingTable(
    request: Idmappingtables.UpdateIdMappingTableRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateIdMappingTableOutput, Idmappingtables.UpdateIdMappingTableError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/idmappingtables/{idMappingTableIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "idMappingTableIdentifier", value: request.idMappingTableIdentifier, schema: s.string() },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsIdmappingtablesRequestUpdateIdMappingTableSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateIdMappingTableOutputSchema },
        errorFactory: Idmappingtables.UpdateIdMappingTableError,
      },
      options,
    );
  }
}

export namespace Idmappingtables {
  export type CreateIdMappingTableRequest = {
    /** The unique identifier of the membership that contains the ID mapping table. */
    membershipIdentifier: string;
    body?: MembershipsIdmappingtablesRequest;
  };

  export class CreateIdMappingTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIdMappingTableError> = [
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

  export type DeleteIdMappingTableRequest = {
    /** The unique identifier of the ID mapping table that you want to delete. */
    idMappingTableIdentifier: string;
    /**
     * The unique identifier of the membership that contains the ID mapping table that you want to
     * delete.
     */
    membershipIdentifier: string;
  };

  export class DeleteIdMappingTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdMappingTableError> = [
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

  export type GetIdMappingTableRequest = {
    /** The unique identifier of the ID mapping table identifier that you want to retrieve. */
    idMappingTableIdentifier: string;
    /**
     * The unique identifier of the membership that contains the ID mapping table that you want to
     * retrieve.
     */
    membershipIdentifier: string;
  };

  export class GetIdMappingTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdMappingTableError> = [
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

  export type ListIdMappingTablesRequest = {
    /**
     * The unique identifier of the membership that contains the ID mapping tables that you want to
     * view.
     */
    membershipIdentifier: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum size of the results that is returned per call. Service chooses a default if it
     * has not been set. Service may return a nextToken even if the maximum results has not been
     * met.
     */
    maxResults?: number;
  };

  export class ListIdMappingTablesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdMappingTablesError> = [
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

  export type UpdateIdMappingTableRequest = {
    /** The unique identifier of the ID mapping table that you want to update. */
    idMappingTableIdentifier: string;
    /**
     * The unique identifier of the membership that contains the ID mapping table that you want to
     * update.
     */
    membershipIdentifier: string;
    body?: MembershipsIdmappingtablesRequestUpdateIdMappingTable;
  };

  export class UpdateIdMappingTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIdMappingTableError> = [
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
