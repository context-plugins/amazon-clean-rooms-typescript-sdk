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
  getAnalysisLogExportOutputSchema,
  type GetAnalysisLogExportOutput,
} from "../models/get-analysis-log-export-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAnalysisLogExportsOutputSchema,
  type ListAnalysisLogExportsOutput,
} from "../models/list-analysis-log-exports-output.js";
import {
  membershipsAnalysislogexportsRequestSchema,
  type MembershipsAnalysislogexportsRequest,
} from "../models/memberships-analysislogexports-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startAnalysisLogExportOutputSchema,
  type StartAnalysisLogExportOutput,
} from "../models/start-analysis-log-export-output.js";
import {
  statusListAnalysisLogExportsSchema,
  type StatusListAnalysisLogExports,
} from "../models/status-list-analysis-log-exports.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Analysislogexports {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Analysis Log Export
   *
   * @remarks
   * Returns information about an analysis log export, including its current status and, if the
   * export failed, the reason for the failure. Poll this operation until the status is SUCCESS or
   * FAILED. An export can't be canceled after it starts.
   *
   * @returns Success
   *
   * @throws {@link Analysislogexports.GetAnalysisLogExportError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAnalysisLogExport(
    request: Analysislogexports.GetAnalysisLogExportRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAnalysisLogExportOutput, Analysislogexports.GetAnalysisLogExportError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/analysislogexports/{analysisLogExportIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "analysisLogExportIdentifier",
            value: request.analysisLogExportIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAnalysisLogExportOutputSchema },
        errorFactory: Analysislogexports.GetAnalysisLogExportError,
      },
      options,
    );
  }

  /**
   * List Analysis Log Exports
   *
   * @remarks
   * Lists analysis log exports, sorted by the most recent export. Results are paginated. Use the
   * nextToken parameter to retrieve additional results.
   *
   * @returns Success
   *
   * @throws {@link Analysislogexports.ListAnalysisLogExportsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAnalysisLogExports(
    request: Analysislogexports.ListAnalysisLogExportsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAnalysisLogExportsOutput, Analysislogexports.ListAnalysisLogExportsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/analysislogexports"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [
          { name: "analysisIdentifier", value: request.analysisIdentifier, schema: s.optional(s.string()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListAnalysisLogExportsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAnalysisLogExportsOutputSchema },
        errorFactory: Analysislogexports.ListAnalysisLogExportsError,
      },
      options,
    );
  }

  /**
   * Start Analysis Log Export
   *
   * @remarks
   * Starts an export of the Apache Spark logs for a protected query to an Amazon S3 bucket that you
   * own. Use the exported logs to diagnose a query that failed or that ran more slowly than you
   * expected. Clean Rooms exports a redacted copy of the Spark logs instead of the raw logs.
   * Analyze the exported logs with the tooling of your choice, such as Spark History Server. For
   * details about what the exported logs contain, see
   * https://docs.aws.amazon.com/clean-rooms/latest/userguide/export-analysis-logs-contents.html.
   * The export runs asynchronously and returns with a status of IN_PROGRESS. Call
   * GetAnalysisLogExport to poll for the final status. To use this operation, you must have the
   * CAN_EXPORT_QUERY_ANALYSIS_LOG ability for your membership. You must also be the query runner or
   * the query payer. Having the ability alone is not sufficient. The query must have reached a
   * terminal state, and it must have reached the execution stage. A query that failed validation or
   * that was canceled before it started produces no Spark logs. Log export isn't supported for
   * queries that use differential privacy, and isn't supported for PySpark jobs. The destination
   * bucket must be in the same Amazon Web Services Reg
   *
   * @returns Success
   *
   * @throws {@link Analysislogexports.StartAnalysisLogExportError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startAnalysisLogExport(
    request: Analysislogexports.StartAnalysisLogExportRequest,
    options?: RequestOptions,
  ): ApiPromise<StartAnalysisLogExportOutput, Analysislogexports.StartAnalysisLogExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/analysislogexports"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsAnalysislogexportsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAnalysisLogExportOutputSchema },
        errorFactory: Analysislogexports.StartAnalysisLogExportError,
      },
      options,
    );
  }
}

export namespace Analysislogexports {
  export type GetAnalysisLogExportRequest = {
    /**
     * A unique identifier for the membership that the analysis log export belongs to. Currently
     * accepts the membership ID.
     */
    membershipIdentifier: string;
    /** The unique identifier of the analysis log export to retrieve. */
    analysisLogExportIdentifier: string;
  };

  export class GetAnalysisLogExportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAnalysisLogExportError> = [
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

  export type ListAnalysisLogExportsRequest = {
    /**
     * A unique identifier for the membership to list analysis log exports for. Currently accepts
     * the membership ID.
     */
    membershipIdentifier: string;
    /**
     * A filter on the unique identifier of the protected query that the analysis logs were exported
     * for.
     */
    analysisIdentifier?: string;
    /** A filter on the status of the analysis log export. */
    status?: StatusListAnalysisLogExports;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a nextToken even if the
     * maxResults value has not been met.
     */
    maxResults?: number;
  };

  export class ListAnalysisLogExportsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnalysisLogExportsError> = [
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

  export type StartAnalysisLogExportRequest = {
    /**
     * A unique identifier for the membership to export the analysis logs for. Currently accepts a
     * membership ID.
     */
    membershipIdentifier: string;
    body?: MembershipsAnalysislogexportsRequest;
  };

  export class StartAnalysisLogExportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAnalysisLogExportError> = [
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
}
