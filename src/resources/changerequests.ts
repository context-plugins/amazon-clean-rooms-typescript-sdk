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
  collaborationsChangeRequestsRequestUpdateCollaborationChangeRequestSchema,
  type CollaborationsChangeRequestsRequestUpdateCollaborationChangeRequest,
} from "../models/collaborations-change-requests-request-update-collaboration-change-request.js";
import {
  collaborationsChangeRequestsRequestSchema,
  type CollaborationsChangeRequestsRequest,
} from "../models/collaborations-change-requests-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createCollaborationChangeRequestOutputSchema,
  type CreateCollaborationChangeRequestOutput,
} from "../models/create-collaboration-change-request-output.js";
import {
  getCollaborationChangeRequestOutputSchema,
  type GetCollaborationChangeRequestOutput,
} from "../models/get-collaboration-change-request-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCollaborationChangeRequestsOutputSchema,
  type ListCollaborationChangeRequestsOutput,
} from "../models/list-collaboration-change-requests-output.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListCollaborationChangeRequestsSchema,
  type StatusListCollaborationChangeRequests,
} from "../models/status-list-collaboration-change-requests.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateCollaborationChangeRequestOutputSchema,
  type UpdateCollaborationChangeRequestOutput,
} from "../models/update-collaboration-change-request-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Changerequests {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Collaboration Change Request
   *
   * @remarks
   * Creates a new change request to modify an existing collaboration. This enables post-creation
   * modifications to collaborations through a structured API-driven approach.
   *
   * @returns Success
   *
   * @throws {@link Changerequests.CreateCollaborationChangeRequestError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCollaborationChangeRequest(
    request: Changerequests.CreateCollaborationChangeRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateCollaborationChangeRequestOutput,
    Changerequests.CreateCollaborationChangeRequestError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/changeRequests"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => collaborationsChangeRequestsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCollaborationChangeRequestOutputSchema },
        errorFactory: Changerequests.CreateCollaborationChangeRequestError,
      },
      options,
    );
  }

  /**
   * Get Collaboration Change Request
   *
   * @remarks
   * Retrieves detailed information about a specific collaboration change request.
   *
   * @returns Success
   *
   * @throws {@link Changerequests.GetCollaborationChangeRequestError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCollaborationChangeRequest(
    request: Changerequests.GetCollaborationChangeRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCollaborationChangeRequestOutput, Changerequests.GetCollaborationChangeRequestError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/changeRequests/{changeRequestIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          { name: "changeRequestIdentifier", value: request.changeRequestIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCollaborationChangeRequestOutputSchema },
        errorFactory: Changerequests.GetCollaborationChangeRequestError,
      },
      options,
    );
  }

  /**
   * List Collaboration Change Requests
   *
   * @remarks
   * Lists all change requests for a collaboration with pagination support. Returns change requests
   * sorted by creation time.
   *
   * @returns Success
   *
   * @throws {@link Changerequests.ListCollaborationChangeRequestsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCollaborationChangeRequests(
    request: Changerequests.ListCollaborationChangeRequestsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCollaborationChangeRequestsOutput, Changerequests.ListCollaborationChangeRequestsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/changeRequests"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
        ],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListCollaborationChangeRequestsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCollaborationChangeRequestsOutputSchema },
        errorFactory: Changerequests.ListCollaborationChangeRequestsError,
      },
      options,
    );
  }

  /**
   * Update Collaboration Change Request
   *
   * @remarks
   * Updates an existing collaboration change request. This operation allows approval actions for
   * pending change requests in collaborations (APPROVE, DENY, CANCEL, COMMIT). For change requests
   * without automatic approval, a member in the collaboration can manually APPROVE or DENY a change
   * request. The collaboration owner can manually CANCEL or COMMIT a change request.
   *
   * @returns Success
   *
   * @throws {@link Changerequests.UpdateCollaborationChangeRequestError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCollaborationChangeRequest(
    request: Changerequests.UpdateCollaborationChangeRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateCollaborationChangeRequestOutput,
    Changerequests.UpdateCollaborationChangeRequestError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/changeRequests/{changeRequestIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          { name: "changeRequestIdentifier", value: request.changeRequestIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => collaborationsChangeRequestsRequestUpdateCollaborationChangeRequestSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateCollaborationChangeRequestOutputSchema },
        errorFactory: Changerequests.UpdateCollaborationChangeRequestError,
      },
      options,
    );
  }
}

export namespace Changerequests {
  export type CreateCollaborationChangeRequestRequest = {
    /** The identifier of the collaboration that the change request is made against. */
    collaborationIdentifier: string;
    body?: CollaborationsChangeRequestsRequest;
  };

  export class CreateCollaborationChangeRequestError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCollaborationChangeRequestError> = [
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

  export type GetCollaborationChangeRequestRequest = {
    /** The identifier of the collaboration that the change request is made against. */
    collaborationIdentifier: string;
    /** A unique identifier for the change request to retrieve. */
    changeRequestIdentifier: string;
  };

  export class GetCollaborationChangeRequestError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCollaborationChangeRequestError> = [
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

  export type ListCollaborationChangeRequestsRequest = {
    /** The identifier of the collaboration that the change request is made against. */
    collaborationIdentifier: string;
    /** A filter to only return change requests with the specified status. */
    status?: StatusListCollaborationChangeRequests;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /** The maximum number of results that are returned for an API request call. */
    maxResults?: number;
  };

  export class ListCollaborationChangeRequestsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCollaborationChangeRequestsError> = [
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

  export type UpdateCollaborationChangeRequestRequest = {
    /**
     * The unique identifier of the collaboration that contains the change request to be updated.
     */
    collaborationIdentifier: string;
    /**
     * The unique identifier of the specific change request to be updated within the collaboration.
     */
    changeRequestIdentifier: string;
    body?: CollaborationsChangeRequestsRequestUpdateCollaborationChangeRequest;
  };

  export class UpdateCollaborationChangeRequestError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCollaborationChangeRequestError> = [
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
