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
  createPrivacyBudgetTemplateOutputSchema,
  type CreatePrivacyBudgetTemplateOutput,
} from "../models/create-privacy-budget-template-output.js";
import {
  getCollaborationPrivacyBudgetTemplateOutputSchema,
  type GetCollaborationPrivacyBudgetTemplateOutput,
} from "../models/get-collaboration-privacy-budget-template-output.js";
import {
  getPrivacyBudgetTemplateOutputSchema,
  type GetPrivacyBudgetTemplateOutput,
} from "../models/get-privacy-budget-template-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCollaborationPrivacyBudgetTemplatesOutputSchema,
  type ListCollaborationPrivacyBudgetTemplatesOutput,
} from "../models/list-collaboration-privacy-budget-templates-output.js";
import {
  listPrivacyBudgetTemplatesOutputSchema,
  type ListPrivacyBudgetTemplatesOutput,
} from "../models/list-privacy-budget-templates-output.js";
import {
  membershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplateSchema,
  type MembershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplate,
} from "../models/memberships-privacybudgettemplates-request-update-privacy-budget-template.js";
import {
  membershipsPrivacybudgettemplatesRequestSchema,
  type MembershipsPrivacybudgettemplatesRequest,
} from "../models/memberships-privacybudgettemplates-request.js";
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
  updatePrivacyBudgetTemplateOutputSchema,
  type UpdatePrivacyBudgetTemplateOutput,
} from "../models/update-privacy-budget-template-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Privacybudgettemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Privacy Budget Template
   *
   * @remarks
   * Creates a privacy budget template for a specified collaboration. Each collaboration can have
   * only one privacy budget template. If you need to change the privacy budget template, use the
   * UpdatePrivacyBudgetTemplate operation.
   *
   * @returns Success
   *
   * @throws {@link Privacybudgettemplates.CreatePrivacyBudgetTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPrivacyBudgetTemplate(
    request: Privacybudgettemplates.CreatePrivacyBudgetTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePrivacyBudgetTemplateOutput, Privacybudgettemplates.CreatePrivacyBudgetTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/privacybudgettemplates"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsPrivacybudgettemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPrivacyBudgetTemplateOutputSchema },
        errorFactory: Privacybudgettemplates.CreatePrivacyBudgetTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Privacy Budget Template
   *
   * @remarks
   * Deletes a privacy budget template for a specified collaboration.
   *
   * @returns Success
   *
   * @throws {@link Privacybudgettemplates.DeletePrivacyBudgetTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePrivacyBudgetTemplate(
    request: Privacybudgettemplates.DeletePrivacyBudgetTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Privacybudgettemplates.DeletePrivacyBudgetTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/privacybudgettemplates/{privacyBudgetTemplateIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "privacyBudgetTemplateIdentifier",
            value: request.privacyBudgetTemplateIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Privacybudgettemplates.DeletePrivacyBudgetTemplateError,
      },
      options,
    );
  }

  /**
   * Get Collaboration Privacy Budget Template
   *
   * @remarks
   * Returns details about a specified privacy budget template.
   *
   * @returns Success
   *
   * @throws {@link Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCollaborationPrivacyBudgetTemplate(
    request: Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCollaborationPrivacyBudgetTemplateOutput,
    Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/privacybudgettemplates/{privacyBudgetTemplateIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          {
            name: "privacyBudgetTemplateIdentifier",
            value: request.privacyBudgetTemplateIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCollaborationPrivacyBudgetTemplateOutputSchema },
        errorFactory: Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError,
      },
      options,
    );
  }

  /**
   * Get Privacy Budget Template
   *
   * @remarks
   * Returns details for a specified privacy budget template.
   *
   * @returns Success
   *
   * @throws {@link Privacybudgettemplates.GetPrivacyBudgetTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPrivacyBudgetTemplate(
    request: Privacybudgettemplates.GetPrivacyBudgetTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPrivacyBudgetTemplateOutput, Privacybudgettemplates.GetPrivacyBudgetTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/privacybudgettemplates/{privacyBudgetTemplateIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "privacyBudgetTemplateIdentifier",
            value: request.privacyBudgetTemplateIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPrivacyBudgetTemplateOutputSchema },
        errorFactory: Privacybudgettemplates.GetPrivacyBudgetTemplateError,
      },
      options,
    );
  }

  /**
   * List Collaboration Privacy Budget Templates
   *
   * @remarks
   * Returns an array that summarizes each privacy budget template in a specified collaboration.
   *
   * @returns Success
   *
   * @throws {@link Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCollaborationPrivacyBudgetTemplates(
    request: Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListCollaborationPrivacyBudgetTemplatesOutput,
    Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/privacybudgettemplates",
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
        success: { kind: "json", schema: listCollaborationPrivacyBudgetTemplatesOutputSchema },
        errorFactory: Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError,
      },
      options,
    );
  }

  /**
   * List Privacy Budget Templates
   *
   * @remarks
   * Returns detailed information about the privacy budget templates in a specified membership.
   *
   * @returns Success
   *
   * @throws {@link Privacybudgettemplates.ListPrivacyBudgetTemplatesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPrivacyBudgetTemplates(
    request: Privacybudgettemplates.ListPrivacyBudgetTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPrivacyBudgetTemplatesOutput, Privacybudgettemplates.ListPrivacyBudgetTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/privacybudgettemplates"),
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
        success: { kind: "json", schema: listPrivacyBudgetTemplatesOutputSchema },
        errorFactory: Privacybudgettemplates.ListPrivacyBudgetTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Privacy Budget Template
   *
   * @remarks
   * Updates the privacy budget template for the specified collaboration.
   *
   * @returns Success
   *
   * @throws {@link Privacybudgettemplates.UpdatePrivacyBudgetTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePrivacyBudgetTemplate(
    request: Privacybudgettemplates.UpdatePrivacyBudgetTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePrivacyBudgetTemplateOutput, Privacybudgettemplates.UpdatePrivacyBudgetTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/privacybudgettemplates/{privacyBudgetTemplateIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "privacyBudgetTemplateIdentifier",
            value: request.privacyBudgetTemplateIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => membershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplateSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updatePrivacyBudgetTemplateOutputSchema },
        errorFactory: Privacybudgettemplates.UpdatePrivacyBudgetTemplateError,
      },
      options,
    );
  }
}

export namespace Privacybudgettemplates {
  export type CreatePrivacyBudgetTemplateRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. The privacy budget
     * template is created in the collaboration that this membership belongs to. Accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    body?: MembershipsPrivacybudgettemplatesRequest;
  };

  export class CreatePrivacyBudgetTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePrivacyBudgetTemplateError> = [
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

  export type DeletePrivacyBudgetTemplateRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. The privacy budget
     * template is deleted from the collaboration that this membership belongs to. Accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    /** A unique identifier for your privacy budget template. */
    privacyBudgetTemplateIdentifier: string;
  };

  export class DeletePrivacyBudgetTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePrivacyBudgetTemplateError> = [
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

  export type GetCollaborationPrivacyBudgetTemplateRequest = {
    /** A unique identifier for one of your collaborations. */
    collaborationIdentifier: string;
    /** A unique identifier for one of your privacy budget templates. */
    privacyBudgetTemplateIdentifier: string;
  };

  export class GetCollaborationPrivacyBudgetTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCollaborationPrivacyBudgetTemplateError> = [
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

  export type GetPrivacyBudgetTemplateRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. The privacy budget
     * template is retrieved from the collaboration that this membership belongs to. Accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    /** A unique identifier for your privacy budget template. */
    privacyBudgetTemplateIdentifier: string;
  };

  export class GetPrivacyBudgetTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPrivacyBudgetTemplateError> = [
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

  export type ListCollaborationPrivacyBudgetTemplatesRequest = {
    /** A unique identifier for one of your collaborations. */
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

  export class ListCollaborationPrivacyBudgetTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCollaborationPrivacyBudgetTemplatesError> = [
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

  export type ListPrivacyBudgetTemplatesRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. The privacy budget
     * templates are retrieved from the collaboration that this membership belongs to. Accepts a
     * membership ID.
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

  export class ListPrivacyBudgetTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPrivacyBudgetTemplatesError> = [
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

  export type UpdatePrivacyBudgetTemplateRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. The privacy budget
     * template is updated in the collaboration that this membership belongs to. Accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    /** A unique identifier for your privacy budget template that you want to update. */
    privacyBudgetTemplateIdentifier: string;
    body?: MembershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplate;
  };

  export class UpdatePrivacyBudgetTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePrivacyBudgetTemplateError> = [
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
