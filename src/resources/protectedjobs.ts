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
  getProtectedJobOutputSchema,
  type GetProtectedJobOutput,
} from "../models/get-protected-job-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listProtectedJobsOutputSchema,
  type ListProtectedJobsOutput,
} from "../models/list-protected-jobs-output.js";
import {
  membershipsProtectedJobsRequestStartProtectedJobSchema,
  type MembershipsProtectedJobsRequestStartProtectedJob,
} from "../models/memberships-protected-jobs-request-start-protected-job.js";
import {
  membershipsProtectedJobsRequestSchema,
  type MembershipsProtectedJobsRequest,
} from "../models/memberships-protected-jobs-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startProtectedJobOutputSchema,
  type StartProtectedJobOutput,
} from "../models/start-protected-job-output.js";
import {
  statusListProtectedJobsSchema,
  type StatusListProtectedJobs,
} from "../models/status-list-protected-jobs.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateProtectedJobOutputSchema,
  type UpdateProtectedJobOutput,
} from "../models/update-protected-job-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Protectedjobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Protected Job
   *
   * @remarks
   * Returns job processing metadata.
   *
   * @returns Success
   *
   * @throws {@link Protectedjobs.GetProtectedJobError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getProtectedJob(
    request: Protectedjobs.GetProtectedJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProtectedJobOutput, Protectedjobs.GetProtectedJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/protectedJobs/{protectedJobIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          { name: "protectedJobIdentifier", value: request.protectedJobIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getProtectedJobOutputSchema },
        errorFactory: Protectedjobs.GetProtectedJobError,
      },
      options,
    );
  }

  /**
   * List Protected Jobs
   *
   * @remarks
   * Lists protected jobs, sorted by most recent job.
   *
   * @returns Success
   *
   * @throws {@link Protectedjobs.ListProtectedJobsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listProtectedJobs(
    request: Protectedjobs.ListProtectedJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProtectedJobsOutput, Protectedjobs.ListProtectedJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/protectedJobs"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListProtectedJobsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProtectedJobsOutputSchema },
        errorFactory: Protectedjobs.ListProtectedJobsError,
      },
      options,
    );
  }

  /**
   * Start Protected Job
   *
   * @remarks
   * Creates a protected job that is started by Clean Rooms.
   *
   * @returns Success
   *
   * @throws {@link Protectedjobs.StartProtectedJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startProtectedJob(
    request: Protectedjobs.StartProtectedJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartProtectedJobOutput, Protectedjobs.StartProtectedJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/protectedJobs"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsProtectedJobsRequestStartProtectedJobSchema)),
        },
      },
      {
        success: { kind: "json", schema: startProtectedJobOutputSchema },
        errorFactory: Protectedjobs.StartProtectedJobError,
      },
      options,
    );
  }

  /**
   * Update Protected Job
   *
   * @remarks
   * Updates the processing of a currently running job.
   *
   * @returns Success
   *
   * @throws {@link Protectedjobs.UpdateProtectedJobError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateProtectedJob(
    request: Protectedjobs.UpdateProtectedJobRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateProtectedJobOutput, Protectedjobs.UpdateProtectedJobError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/protectedJobs/{protectedJobIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          { name: "protectedJobIdentifier", value: request.protectedJobIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsProtectedJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateProtectedJobOutputSchema },
        errorFactory: Protectedjobs.UpdateProtectedJobError,
      },
      options,
    );
  }
}

export namespace Protectedjobs {
  export type GetProtectedJobRequest = {
    /** The identifier for a membership in a protected job instance. */
    membershipIdentifier: string;
    /** The identifier for the protected job instance. */
    protectedJobIdentifier: string;
  };

  export class GetProtectedJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProtectedJobError> = [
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

  export type ListProtectedJobsRequest = {
    /** The identifier for the membership in the collaboration. */
    membershipIdentifier: string;
    /** A filter on the status of the protected job. */
    status?: StatusListProtectedJobs;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a `nextToken` even if the
     * `maxResults` value has not been met.
     */
    maxResults?: number;
  };

  export class ListProtectedJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProtectedJobsError> = [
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

  export type StartProtectedJobRequest = {
    /**
     * A unique identifier for the membership to run this job against. Currently accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    body?: MembershipsProtectedJobsRequestStartProtectedJob;
  };

  export class StartProtectedJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartProtectedJobError> = [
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

  export type UpdateProtectedJobRequest = {
    /** The identifier for a member of a protected job instance. */
    membershipIdentifier: string;
    /** The identifier of the protected job to update. */
    protectedJobIdentifier: string;
    body?: MembershipsProtectedJobsRequest;
  };

  export class UpdateProtectedJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProtectedJobError> = [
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
