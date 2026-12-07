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
  createConfiguredAudienceModelAssociationOutputSchema,
  type CreateConfiguredAudienceModelAssociationOutput,
} from "../models/create-configured-audience-model-association-output.js";
import {
  getCollaborationConfiguredAudienceModelAssociationOutputSchema,
  type GetCollaborationConfiguredAudienceModelAssociationOutput,
} from "../models/get-collaboration-configured-audience-model-association-output.js";
import {
  getConfiguredAudienceModelAssociationOutputSchema,
  type GetConfiguredAudienceModelAssociationOutput,
} from "../models/get-configured-audience-model-association-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCollaborationConfiguredAudienceModelAssociationsOutputSchema,
  type ListCollaborationConfiguredAudienceModelAssociationsOutput,
} from "../models/list-collaboration-configured-audience-model-associations-output.js";
import {
  listConfiguredAudienceModelAssociationsOutputSchema,
  type ListConfiguredAudienceModelAssociationsOutput,
} from "../models/list-configured-audience-model-associations-output.js";
import {
  membershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociationSchema,
  type MembershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociation,
} from "../models/memberships-configuredaudiencemodelassociations-request-update-configured-audience-model-association.js";
import {
  membershipsConfiguredaudiencemodelassociationsRequestSchema,
  type MembershipsConfiguredaudiencemodelassociationsRequest,
} from "../models/memberships-configuredaudiencemodelassociations-request.js";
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
  updateConfiguredAudienceModelAssociationOutputSchema,
  type UpdateConfiguredAudienceModelAssociationOutput,
} from "../models/update-configured-audience-model-association-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Configuredaudiencemodelassociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Configured Audience Model Association
   *
   * @remarks
   * Provides the details necessary to create a configured audience model association.
   *
   * @returns Success
   *
   * @throws {@link
   * Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConfiguredAudienceModelAssociation(
    request: Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateConfiguredAudienceModelAssociationOutput,
    Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredaudiencemodelassociations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsConfiguredaudiencemodelassociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConfiguredAudienceModelAssociationOutputSchema },
        errorFactory: Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Configured Audience Model Association
   *
   * @remarks
   * Provides the information necessary to delete a configured audience model association.
   *
   * @returns Success
   *
   * @throws {@link
   * Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConfiguredAudienceModelAssociation(
    request: Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredaudiencemodelassociations/{configuredAudienceModelAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "configuredAudienceModelAssociationIdentifier",
            value: request.configuredAudienceModelAssociationIdentifier,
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
        errorFactory: Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError,
      },
      options,
    );
  }

  /**
   * Get Collaboration Configured Audience Model Association
   *
   * @remarks
   * Retrieves a configured audience model association within a collaboration.
   *
   * @returns Success
   *
   * @throws {@link
   * Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCollaborationConfiguredAudienceModelAssociation(
    request: Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCollaborationConfiguredAudienceModelAssociationOutput,
    Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/configuredaudiencemodelassociations/{configuredAudienceModelAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          {
            name: "configuredAudienceModelAssociationIdentifier",
            value: request.configuredAudienceModelAssociationIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCollaborationConfiguredAudienceModelAssociationOutputSchema },
        errorFactory:
          Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError,
      },
      options,
    );
  }

  /**
   * Get Configured Audience Model Association
   *
   * @remarks
   * Returns information about a configured audience model association.
   *
   * @returns Success
   *
   * @throws {@link Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConfiguredAudienceModelAssociation(
    request: Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetConfiguredAudienceModelAssociationOutput,
    Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredaudiencemodelassociations/{configuredAudienceModelAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "configuredAudienceModelAssociationIdentifier",
            value: request.configuredAudienceModelAssociationIdentifier,
            schema: s.string(),
          },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConfiguredAudienceModelAssociationOutputSchema },
        errorFactory: Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError,
      },
      options,
    );
  }

  /**
   * List Collaboration Configured Audience Model Associations
   *
   * @remarks
   * Lists configured audience model associations within a collaboration.
   *
   * @returns Success
   *
   * @throws {@link
   * Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCollaborationConfiguredAudienceModelAssociations(
    request: Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListCollaborationConfiguredAudienceModelAssociationsOutput,
    Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/configuredaudiencemodelassociations",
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
        success: { kind: "json", schema: listCollaborationConfiguredAudienceModelAssociationsOutputSchema },
        errorFactory:
          Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError,
      },
      options,
    );
  }

  /**
   * List Configured Audience Model Associations
   *
   * @remarks
   * Lists information about requested configured audience model associations.
   *
   * @returns Success
   *
   * @throws {@link
   * Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConfiguredAudienceModelAssociations(
    request: Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListConfiguredAudienceModelAssociationsOutput,
    Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredaudiencemodelassociations",
        ),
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
        success: { kind: "json", schema: listConfiguredAudienceModelAssociationsOutputSchema },
        errorFactory: Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError,
      },
      options,
    );
  }

  /**
   * Update Configured Audience Model Association
   *
   * @remarks
   * Provides the details necessary to update a configured audience model association.
   *
   * @returns Success
   *
   * @throws {@link
   * Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConfiguredAudienceModelAssociation(
    request: Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateConfiguredAudienceModelAssociationOutput,
    Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredaudiencemodelassociations/{configuredAudienceModelAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "configuredAudienceModelAssociationIdentifier",
            value: request.configuredAudienceModelAssociationIdentifier,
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
            s.lazy(() =>
              membershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociationSchema,
            ),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateConfiguredAudienceModelAssociationOutputSchema },
        errorFactory: Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError,
      },
      options,
    );
  }
}

export namespace Configuredaudiencemodelassociations {
  export type CreateConfiguredAudienceModelAssociationRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. The configured audience
     * model is associated to the collaboration that this membership belongs to. Accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    body?: MembershipsConfiguredaudiencemodelassociationsRequest;
  };

  export class CreateConfiguredAudienceModelAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConfiguredAudienceModelAssociationError> = [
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

  export type DeleteConfiguredAudienceModelAssociationRequest = {
    /** A unique identifier of the configured audience model association that you want to delete. */
    configuredAudienceModelAssociationIdentifier: string;
    /**
     * A unique identifier of the membership that contains the audience model association that you
     * want to delete.
     */
    membershipIdentifier: string;
  };

  export class DeleteConfiguredAudienceModelAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfiguredAudienceModelAssociationError> = [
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

  export type GetCollaborationConfiguredAudienceModelAssociationRequest = {
    /**
     * A unique identifier for the collaboration that the configured audience model association
     * belongs to. Accepts a collaboration ID.
     */
    collaborationIdentifier: string;
    /**
     * A unique identifier for the configured audience model association that you want to retrieve.
     */
    configuredAudienceModelAssociationIdentifier: string;
  };

  export class GetCollaborationConfiguredAudienceModelAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCollaborationConfiguredAudienceModelAssociationError> = [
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

  export type GetConfiguredAudienceModelAssociationRequest = {
    /**
     * A unique identifier for the configured audience model association that you want to retrieve.
     */
    configuredAudienceModelAssociationIdentifier: string;
    /**
     * A unique identifier for the membership that contains the configured audience model
     * association that you want to retrieve.
     */
    membershipIdentifier: string;
  };

  export class GetConfiguredAudienceModelAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfiguredAudienceModelAssociationError> = [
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

  export type ListCollaborationConfiguredAudienceModelAssociationsRequest = {
    /**
     * A unique identifier for the collaboration that the configured audience model association
     * belongs to. Accepts a collaboration ID.
     */
    collaborationIdentifier: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a `nextToken` even if the
     * `maxResults` value has not been met.
     */
    maxResults?: number;
  };

  export class ListCollaborationConfiguredAudienceModelAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCollaborationConfiguredAudienceModelAssociationsError> = [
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

  export type ListConfiguredAudienceModelAssociationsRequest = {
    /**
     * A unique identifier for a membership that contains the configured audience model associations
     * that you want to retrieve.
     */
    membershipIdentifier: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a `nextToken` even if the
     * `maxResults` value has not been met.
     */
    maxResults?: number;
  };

  export class ListConfiguredAudienceModelAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConfiguredAudienceModelAssociationsError> = [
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

  export type UpdateConfiguredAudienceModelAssociationRequest = {
    /**
     * A unique identifier for the configured audience model association that you want to update.
     */
    configuredAudienceModelAssociationIdentifier: string;
    /**
     * A unique identifier of the membership that contains the configured audience model association
     * that you want to update.
     */
    membershipIdentifier: string;
    body?: MembershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociation;
  };

  export class UpdateConfiguredAudienceModelAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfiguredAudienceModelAssociationError> = [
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
