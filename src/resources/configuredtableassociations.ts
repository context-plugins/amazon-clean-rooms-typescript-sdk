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
  createConfiguredTableAssociationOutputSchema,
  type CreateConfiguredTableAssociationOutput,
} from "../models/create-configured-table-association-output.js";
import {
  getConfiguredTableAssociationOutputSchema,
  type GetConfiguredTableAssociationOutput,
} from "../models/get-configured-table-association-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listConfiguredTableAssociationsOutputSchema,
  type ListConfiguredTableAssociationsOutput,
} from "../models/list-configured-table-associations-output.js";
import {
  membershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociationSchema,
  type MembershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociation,
} from "../models/memberships-configured-table-associations-request-update-configured-table-association.js";
import {
  membershipsConfiguredTableAssociationsRequestSchema,
  type MembershipsConfiguredTableAssociationsRequest,
} from "../models/memberships-configured-table-associations-request.js";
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
  updateConfiguredTableAssociationOutputSchema,
  type UpdateConfiguredTableAssociationOutput,
} from "../models/update-configured-table-association-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Configuredtableassociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Configured Table Association
   *
   * @remarks
   * Creates a configured table association. A configured table association links a configured table
   * with a collaboration.
   *
   * @returns Success
   *
   * @throws {@link Configuredtableassociations.CreateConfiguredTableAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConfiguredTableAssociation(
    request: Configuredtableassociations.CreateConfiguredTableAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateConfiguredTableAssociationOutput,
    Configuredtableassociations.CreateConfiguredTableAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/configuredTableAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsConfiguredTableAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createConfiguredTableAssociationOutputSchema },
        errorFactory: Configuredtableassociations.CreateConfiguredTableAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Configured Table Association
   *
   * @remarks
   * Deletes a configured table association.
   *
   * @returns Success
   *
   * @throws {@link Configuredtableassociations.DeleteConfiguredTableAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConfiguredTableAssociation(
    request: Configuredtableassociations.DeleteConfiguredTableAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Configuredtableassociations.DeleteConfiguredTableAssociationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "configuredTableAssociationIdentifier",
            value: request.configuredTableAssociationIdentifier,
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
        errorFactory: Configuredtableassociations.DeleteConfiguredTableAssociationError,
      },
      options,
    );
  }

  /**
   * Get Configured Table Association
   *
   * @remarks
   * Retrieves a configured table association.
   *
   * @returns Success
   *
   * @throws {@link Configuredtableassociations.GetConfiguredTableAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConfiguredTableAssociation(
    request: Configuredtableassociations.GetConfiguredTableAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetConfiguredTableAssociationOutput,
    Configuredtableassociations.GetConfiguredTableAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "configuredTableAssociationIdentifier",
            value: request.configuredTableAssociationIdentifier,
            schema: s.string(),
          },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConfiguredTableAssociationOutputSchema },
        errorFactory: Configuredtableassociations.GetConfiguredTableAssociationError,
      },
      options,
    );
  }

  /**
   * List Configured Table Associations
   *
   * @remarks
   * Lists configured table associations for a membership.
   *
   * @returns Success
   *
   * @throws {@link Configuredtableassociations.ListConfiguredTableAssociationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConfiguredTableAssociations(
    request: Configuredtableassociations.ListConfiguredTableAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListConfiguredTableAssociationsOutput,
    Configuredtableassociations.ListConfiguredTableAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/configuredTableAssociations"),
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
        success: { kind: "json", schema: listConfiguredTableAssociationsOutputSchema },
        errorFactory: Configuredtableassociations.ListConfiguredTableAssociationsError,
      },
      options,
    );
  }

  /**
   * Update Configured Table Association
   *
   * @remarks
   * Updates a configured table association.
   *
   * @returns Success
   *
   * @throws {@link Configuredtableassociations.UpdateConfiguredTableAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConfiguredTableAssociation(
    request: Configuredtableassociations.UpdateConfiguredTableAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateConfiguredTableAssociationOutput,
    Configuredtableassociations.UpdateConfiguredTableAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "configuredTableAssociationIdentifier",
            value: request.configuredTableAssociationIdentifier,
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
            s.lazy(() => membershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociationSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateConfiguredTableAssociationOutputSchema },
        errorFactory: Configuredtableassociations.UpdateConfiguredTableAssociationError,
      },
      options,
    );
  }
}

export namespace Configuredtableassociations {
  export type CreateConfiguredTableAssociationRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. The configured table is
     * associated to the collaboration that this membership belongs to. Currently accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    body?: MembershipsConfiguredTableAssociationsRequest;
  };

  export class CreateConfiguredTableAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateConfiguredTableAssociationError> = [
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

  export type DeleteConfiguredTableAssociationRequest = {
    /**
     * The unique ID for the configured table association to be deleted. Currently accepts the
     * configured table ID.
     */
    configuredTableAssociationIdentifier: string;
    /**
     * A unique identifier for the membership that the configured table association belongs to.
     * Currently accepts the membership ID.
     */
    membershipIdentifier: string;
  };

  export class DeleteConfiguredTableAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConfiguredTableAssociationError> = [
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

  export type GetConfiguredTableAssociationRequest = {
    /**
     * The unique ID for the configured table association to retrieve. Currently accepts the
     * configured table ID.
     */
    configuredTableAssociationIdentifier: string;
    /**
     * A unique identifier for the membership that the configured table association belongs to.
     * Currently accepts the membership ID.
     */
    membershipIdentifier: string;
  };

  export class GetConfiguredTableAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfiguredTableAssociationError> = [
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

  export type ListConfiguredTableAssociationsRequest = {
    /**
     * A unique identifier for the membership to list configured table associations for. Currently
     * accepts the membership ID.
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

  export class ListConfiguredTableAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConfiguredTableAssociationsError> = [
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

  export type UpdateConfiguredTableAssociationRequest = {
    /**
     * The unique identifier for the configured table association to update. Currently accepts the
     * configured table association ID.
     */
    configuredTableAssociationIdentifier: string;
    /** The unique ID for the membership that the configured table association belongs to. */
    membershipIdentifier: string;
    body?: MembershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociation;
  };

  export class UpdateConfiguredTableAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfiguredTableAssociationError> = [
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
