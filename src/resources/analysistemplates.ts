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
  createAnalysisTemplateOutputSchema,
  type CreateAnalysisTemplateOutput,
} from "../models/create-analysis-template-output.js";
import {
  getAnalysisTemplateOutputSchema,
  type GetAnalysisTemplateOutput,
} from "../models/get-analysis-template-output.js";
import {
  getCollaborationAnalysisTemplateOutputSchema,
  type GetCollaborationAnalysisTemplateOutput,
} from "../models/get-collaboration-analysis-template-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAnalysisTemplatesOutputSchema,
  type ListAnalysisTemplatesOutput,
} from "../models/list-analysis-templates-output.js";
import {
  listCollaborationAnalysisTemplatesOutputSchema,
  type ListCollaborationAnalysisTemplatesOutput,
} from "../models/list-collaboration-analysis-templates-output.js";
import {
  membershipsAnalysistemplatesRequestUpdateAnalysisTemplateSchema,
  type MembershipsAnalysistemplatesRequestUpdateAnalysisTemplate,
} from "../models/memberships-analysistemplates-request-update-analysis-template.js";
import {
  membershipsAnalysistemplatesRequestSchema,
  type MembershipsAnalysistemplatesRequest,
} from "../models/memberships-analysistemplates-request.js";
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
  updateAnalysisTemplateOutputSchema,
  type UpdateAnalysisTemplateOutput,
} from "../models/update-analysis-template-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Analysistemplates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Analysis Template
   *
   * @remarks
   * Creates a new analysis template.
   *
   * @returns Success
   *
   * @throws {@link Analysistemplates.CreateAnalysisTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAnalysisTemplate(
    request: Analysistemplates.CreateAnalysisTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateAnalysisTemplateOutput, Analysistemplates.CreateAnalysisTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/analysistemplates"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsAnalysistemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createAnalysisTemplateOutputSchema },
        errorFactory: Analysistemplates.CreateAnalysisTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Analysis Template
   *
   * @remarks
   * Deletes an analysis template.
   *
   * @returns Success
   *
   * @throws {@link Analysistemplates.DeleteAnalysisTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAnalysisTemplate(
    request: Analysistemplates.DeleteAnalysisTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Analysistemplates.DeleteAnalysisTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/analysistemplates/{analysisTemplateIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "analysisTemplateIdentifier",
            value: request.analysisTemplateIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Analysistemplates.DeleteAnalysisTemplateError,
      },
      options,
    );
  }

  /**
   * Get Analysis Template
   *
   * @remarks
   * Retrieves an analysis template.
   *
   * @returns Success
   *
   * @throws {@link Analysistemplates.GetAnalysisTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAnalysisTemplate(
    request: Analysistemplates.GetAnalysisTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAnalysisTemplateOutput, Analysistemplates.GetAnalysisTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/analysistemplates/{analysisTemplateIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "analysisTemplateIdentifier",
            value: request.analysisTemplateIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAnalysisTemplateOutputSchema },
        errorFactory: Analysistemplates.GetAnalysisTemplateError,
      },
      options,
    );
  }

  /**
   * Get Collaboration Analysis Template
   *
   * @remarks
   * Retrieves an analysis template within a collaboration.
   *
   * @returns Success
   *
   * @throws {@link Analysistemplates.GetCollaborationAnalysisTemplateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCollaborationAnalysisTemplate(
    request: Analysistemplates.GetCollaborationAnalysisTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCollaborationAnalysisTemplateOutput,
    Analysistemplates.GetCollaborationAnalysisTemplateError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/analysistemplates/{analysisTemplateArn}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          { name: "analysisTemplateArn", value: request.analysisTemplateArn, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCollaborationAnalysisTemplateOutputSchema },
        errorFactory: Analysistemplates.GetCollaborationAnalysisTemplateError,
      },
      options,
    );
  }

  /**
   * List Analysis Templates
   *
   * @remarks
   * Lists analysis templates that the caller owns.
   *
   * @returns Success
   *
   * @throws {@link Analysistemplates.ListAnalysisTemplatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnalysisTemplates(
    request: Analysistemplates.ListAnalysisTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAnalysisTemplatesOutput, Analysistemplates.ListAnalysisTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/analysistemplates"),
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
        success: { kind: "json", schema: listAnalysisTemplatesOutputSchema },
        errorFactory: Analysistemplates.ListAnalysisTemplatesError,
      },
      options,
    );
  }

  /**
   * List Collaboration Analysis Templates
   *
   * @remarks
   * Lists analysis templates within a collaboration.
   *
   * @returns Success
   *
   * @throws {@link Analysistemplates.ListCollaborationAnalysisTemplatesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCollaborationAnalysisTemplates(
    request: Analysistemplates.ListCollaborationAnalysisTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListCollaborationAnalysisTemplatesOutput,
    Analysistemplates.ListCollaborationAnalysisTemplatesError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/analysistemplates"),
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
        success: { kind: "json", schema: listCollaborationAnalysisTemplatesOutputSchema },
        errorFactory: Analysistemplates.ListCollaborationAnalysisTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Analysis Template
   *
   * @remarks
   * Updates the analysis template metadata.
   *
   * @returns Success
   *
   * @throws {@link Analysistemplates.UpdateAnalysisTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateAnalysisTemplate(
    request: Analysistemplates.UpdateAnalysisTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateAnalysisTemplateOutput, Analysistemplates.UpdateAnalysisTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/analysistemplates/{analysisTemplateIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "analysisTemplateIdentifier",
            value: request.analysisTemplateIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsAnalysistemplatesRequestUpdateAnalysisTemplateSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAnalysisTemplateOutputSchema },
        errorFactory: Analysistemplates.UpdateAnalysisTemplateError,
      },
      options,
    );
  }
}

export namespace Analysistemplates {
  export type CreateAnalysisTemplateRequest = {
    /** The identifier for a membership resource. */
    membershipIdentifier: string;
    body?: MembershipsAnalysistemplatesRequest;
  };

  export class CreateAnalysisTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnalysisTemplateError> = [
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

  export type DeleteAnalysisTemplateRequest = {
    /** The identifier for a membership resource. */
    membershipIdentifier: string;
    /** The identifier for the analysis template resource. */
    analysisTemplateIdentifier: string;
  };

  export class DeleteAnalysisTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnalysisTemplateError> = [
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

  export type GetAnalysisTemplateRequest = {
    /** The identifier for a membership resource. */
    membershipIdentifier: string;
    /** The identifier for the analysis template resource. */
    analysisTemplateIdentifier: string;
  };

  export class GetAnalysisTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnalysisTemplateError> = [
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

  export type GetCollaborationAnalysisTemplateRequest = {
    /**
     * A unique identifier for the collaboration that the analysis templates belong to. Currently
     * accepts collaboration ID.
     */
    collaborationIdentifier: string;
    /**
     * The Amazon Resource Name (ARN) associated with the analysis template within a collaboration.
     */
    analysisTemplateArn: string;
  };

  export class GetCollaborationAnalysisTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCollaborationAnalysisTemplateError> = [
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

  export type ListAnalysisTemplatesRequest = {
    /** The identifier for a membership resource. */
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

  export class ListAnalysisTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnalysisTemplatesError> = [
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

  export type ListCollaborationAnalysisTemplatesRequest = {
    /**
     * A unique identifier for the collaboration that the analysis templates belong to. Currently
     * accepts collaboration ID.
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

  export class ListCollaborationAnalysisTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCollaborationAnalysisTemplatesError> = [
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

  export type UpdateAnalysisTemplateRequest = {
    /** The identifier for a membership resource. */
    membershipIdentifier: string;
    /** The identifier for the analysis template resource. */
    analysisTemplateIdentifier: string;
    body?: MembershipsAnalysistemplatesRequestUpdateAnalysisTemplate;
  };

  export class UpdateAnalysisTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnalysisTemplateError> = [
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
