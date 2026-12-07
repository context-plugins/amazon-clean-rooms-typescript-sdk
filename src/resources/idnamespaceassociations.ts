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
  createIdNamespaceAssociationOutputSchema,
  type CreateIdNamespaceAssociationOutput,
} from "../models/create-id-namespace-association-output.js";
import {
  getCollaborationIdNamespaceAssociationOutputSchema,
  type GetCollaborationIdNamespaceAssociationOutput,
} from "../models/get-collaboration-id-namespace-association-output.js";
import {
  getIdNamespaceAssociationOutputSchema,
  type GetIdNamespaceAssociationOutput,
} from "../models/get-id-namespace-association-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCollaborationIdNamespaceAssociationsOutputSchema,
  type ListCollaborationIdNamespaceAssociationsOutput,
} from "../models/list-collaboration-id-namespace-associations-output.js";
import {
  listIdNamespaceAssociationsOutputSchema,
  type ListIdNamespaceAssociationsOutput,
} from "../models/list-id-namespace-associations-output.js";
import {
  membershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociationSchema,
  type MembershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociation,
} from "../models/memberships-idnamespaceassociations-request-update-id-namespace-association.js";
import {
  membershipsIdnamespaceassociationsRequestSchema,
  type MembershipsIdnamespaceassociationsRequest,
} from "../models/memberships-idnamespaceassociations-request.js";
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
  updateIdNamespaceAssociationOutputSchema,
  type UpdateIdNamespaceAssociationOutput,
} from "../models/update-id-namespace-association-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Idnamespaceassociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Id Namespace Association
   *
   * @remarks
   * Creates an ID namespace association.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaceassociations.CreateIdNamespaceAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIdNamespaceAssociation(
    request: Idnamespaceassociations.CreateIdNamespaceAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateIdNamespaceAssociationOutput,
    Idnamespaceassociations.CreateIdNamespaceAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/idnamespaceassociations"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsIdnamespaceassociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIdNamespaceAssociationOutputSchema },
        errorFactory: Idnamespaceassociations.CreateIdNamespaceAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Id Namespace Association
   *
   * @remarks
   * Deletes an ID namespace association.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaceassociations.DeleteIdNamespaceAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIdNamespaceAssociation(
    request: Idnamespaceassociations.DeleteIdNamespaceAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Idnamespaceassociations.DeleteIdNamespaceAssociationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/idnamespaceassociations/{idNamespaceAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "idNamespaceAssociationIdentifier",
            value: request.idNamespaceAssociationIdentifier,
            schema: s.string(),
          },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Idnamespaceassociations.DeleteIdNamespaceAssociationError,
      },
      options,
    );
  }

  /**
   * Get Collaboration Id Namespace Association
   *
   * @remarks
   * Retrieves an ID namespace association from a specific collaboration.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCollaborationIdNamespaceAssociation(
    request: Idnamespaceassociations.GetCollaborationIdNamespaceAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCollaborationIdNamespaceAssociationOutput,
    Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/idnamespaceassociations/{idNamespaceAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          {
            name: "idNamespaceAssociationIdentifier",
            value: request.idNamespaceAssociationIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCollaborationIdNamespaceAssociationOutputSchema },
        errorFactory: Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError,
      },
      options,
    );
  }

  /**
   * Get Id Namespace Association
   *
   * @remarks
   * Retrieves an ID namespace association.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaceassociations.GetIdNamespaceAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIdNamespaceAssociation(
    request: Idnamespaceassociations.GetIdNamespaceAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIdNamespaceAssociationOutput, Idnamespaceassociations.GetIdNamespaceAssociationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/idnamespaceassociations/{idNamespaceAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "idNamespaceAssociationIdentifier",
            value: request.idNamespaceAssociationIdentifier,
            schema: s.string(),
          },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIdNamespaceAssociationOutputSchema },
        errorFactory: Idnamespaceassociations.GetIdNamespaceAssociationError,
      },
      options,
    );
  }

  /**
   * List Collaboration Id Namespace Associations
   *
   * @remarks
   * Returns a list of the ID namespace associations in a collaboration.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCollaborationIdNamespaceAssociations(
    request: Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListCollaborationIdNamespaceAssociationsOutput,
    Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/idnamespaceassociations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCollaborationIdNamespaceAssociationsOutputSchema },
        errorFactory: Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError,
      },
      options,
    );
  }

  /**
   * List Id Namespace Associations
   *
   * @remarks
   * Returns a list of ID namespace associations.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaceassociations.ListIdNamespaceAssociationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIdNamespaceAssociations(
    request: Idnamespaceassociations.ListIdNamespaceAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIdNamespaceAssociationsOutput, Idnamespaceassociations.ListIdNamespaceAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/idnamespaceassociations"),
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
        success: { kind: "json", schema: listIdNamespaceAssociationsOutputSchema },
        errorFactory: Idnamespaceassociations.ListIdNamespaceAssociationsError,
      },
      options,
    );
  }

  /**
   * Update Id Namespace Association
   *
   * @remarks
   * Provides the details that are necessary to update an ID namespace association.
   *
   * @returns Success
   *
   * @throws {@link Idnamespaceassociations.UpdateIdNamespaceAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIdNamespaceAssociation(
    request: Idnamespaceassociations.UpdateIdNamespaceAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateIdNamespaceAssociationOutput,
    Idnamespaceassociations.UpdateIdNamespaceAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/idnamespaceassociations/{idNamespaceAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "idNamespaceAssociationIdentifier",
            value: request.idNamespaceAssociationIdentifier,
            schema: s.string(),
          },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => membershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociationSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateIdNamespaceAssociationOutputSchema },
        errorFactory: Idnamespaceassociations.UpdateIdNamespaceAssociationError,
      },
      options,
    );
  }
}

export namespace Idnamespaceassociations {
  export type CreateIdNamespaceAssociationRequest = {
    /** The unique identifier of the membership that contains the ID namespace association. */
    membershipIdentifier: string;
    body?: MembershipsIdnamespaceassociationsRequest;
  };

  export class CreateIdNamespaceAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIdNamespaceAssociationError> = [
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

  export type DeleteIdNamespaceAssociationRequest = {
    /** The unique identifier of the ID namespace association that you want to delete. */
    idNamespaceAssociationIdentifier: string;
    /**
     * The unique identifier of the membership that contains the ID namespace association that you
     * want to delete.
     */
    membershipIdentifier: string;
  };

  export class DeleteIdNamespaceAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdNamespaceAssociationError> = [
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

  export type GetCollaborationIdNamespaceAssociationRequest = {
    /**
     * The unique identifier of the collaboration that contains the ID namespace association that
     * you want to retrieve.
     */
    collaborationIdentifier: string;
    /** The unique identifier of the ID namespace association that you want to retrieve. */
    idNamespaceAssociationIdentifier: string;
  };

  export class GetCollaborationIdNamespaceAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCollaborationIdNamespaceAssociationError> = [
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

  export type GetIdNamespaceAssociationRequest = {
    /** The unique identifier of the ID namespace association that you want to retrieve. */
    idNamespaceAssociationIdentifier: string;
    /**
     * The unique identifier of the membership that contains the ID namespace association that you
     * want to retrieve.
     */
    membershipIdentifier: string;
  };

  export class GetIdNamespaceAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdNamespaceAssociationError> = [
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

  export type ListCollaborationIdNamespaceAssociationsRequest = {
    /**
     * The unique identifier of the collaboration that contains the ID namespace associations that
     * you want to retrieve.
     */
    collaborationIdentifier: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum size of the results that is returned per call. Service chooses a default if it
     * has not been set. Service may return a nextToken even if the maximum results has not been
     * met.&gt;
     */
    maxResults?: number;
  };

  export class ListCollaborationIdNamespaceAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCollaborationIdNamespaceAssociationsError> = [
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

  export type ListIdNamespaceAssociationsRequest = {
    /**
     * The unique identifier of the membership that contains the ID namespace association that you
     * want to view.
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

  export class ListIdNamespaceAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdNamespaceAssociationsError> = [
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

  export type UpdateIdNamespaceAssociationRequest = {
    /** The unique identifier of the ID namespace association that you want to update. */
    idNamespaceAssociationIdentifier: string;
    /**
     * The unique identifier of the membership that contains the ID namespace association that you
     * want to update.
     */
    membershipIdentifier: string;
    body?: MembershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociation;
  };

  export class UpdateIdNamespaceAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIdNamespaceAssociationError> = [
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
