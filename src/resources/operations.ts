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
  batchGetCollaborationAnalysisTemplateOutputSchema,
  type BatchGetCollaborationAnalysisTemplateOutput,
} from "../models/batch-get-collaboration-analysis-template-output.js";
import {
  batchGetSchemaAnalysisRuleOutputSchema,
  type BatchGetSchemaAnalysisRuleOutput,
} from "../models/batch-get-schema-analysis-rule-output.js";
import { batchGetSchemaOutputSchema, type BatchGetSchemaOutput } from "../models/batch-get-schema-output.js";
import {
  collaborationsBatchAnalysistemplatesRequestSchema,
  type CollaborationsBatchAnalysistemplatesRequest,
} from "../models/collaborations-batch-analysistemplates-request.js";
import {
  collaborationsBatchSchemaAnalysisRuleRequestSchema,
  type CollaborationsBatchSchemaAnalysisRuleRequest,
} from "../models/collaborations-batch-schema-analysis-rule-request.js";
import {
  collaborationsBatchSchemaRequestSchema,
  type CollaborationsBatchSchemaRequest,
} from "../models/collaborations-batch-schema-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { getSchemaOutputSchema, type GetSchemaOutput } from "../models/get-schema-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCollaborationPrivacyBudgetsOutputSchema,
  type ListCollaborationPrivacyBudgetsOutput,
} from "../models/list-collaboration-privacy-budgets-output.js";
import {
  listIntermediateTableVersionsOutputSchema,
  type ListIntermediateTableVersionsOutput,
} from "../models/list-intermediate-table-versions-output.js";
import { listMembersOutputSchema, type ListMembersOutput } from "../models/list-members-output.js";
import {
  listPrivacyBudgetsOutputSchema,
  type ListPrivacyBudgetsOutput,
} from "../models/list-privacy-budgets-output.js";
import { listSchemasOutputSchema, type ListSchemasOutput } from "../models/list-schemas-output.js";
import {
  membershipsDisallowIntermediateTableRequestSchema,
  type MembershipsDisallowIntermediateTableRequest,
} from "../models/memberships-disallow-intermediate-table-request.js";
import {
  membershipsIdmappingtablesPopulateRequestSchema,
  type MembershipsIdmappingtablesPopulateRequest,
} from "../models/memberships-idmappingtables-populate-request.js";
import {
  membershipsIntermediateTablesPopulateRequestSchema,
  type MembershipsIntermediateTablesPopulateRequest,
} from "../models/memberships-intermediate-tables-populate-request.js";
import {
  membershipsPreviewprivacyimpactRequestSchema,
  type MembershipsPreviewprivacyimpactRequest,
} from "../models/memberships-previewprivacyimpact-request.js";
import {
  populateIdMappingTableOutputSchema,
  type PopulateIdMappingTableOutput,
} from "../models/populate-id-mapping-table-output.js";
import {
  populateIntermediateTableOutputSchema,
  type PopulateIntermediateTableOutput,
} from "../models/populate-intermediate-table-output.js";
import {
  previewPrivacyImpactOutputSchema,
  type PreviewPrivacyImpactOutput,
} from "../models/preview-privacy-impact-output.js";
import { privacyBudgetTypeSchema, type PrivacyBudgetType } from "../models/privacy-budget-type.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { schemaTypeSchema, type SchemaType } from "../models/schema-type.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Collaboration Analysis Template
   *
   * @remarks
   * Retrieves multiple analysis templates within a collaboration by their Amazon Resource Names
   * (ARNs).
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetCollaborationAnalysisTemplateApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetCollaborationAnalysisTemplate(
    request: Operations.BatchGetCollaborationAnalysisTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchGetCollaborationAnalysisTemplateOutput,
    Operations.BatchGetCollaborationAnalysisTemplateApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/batch-analysistemplates",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => collaborationsBatchAnalysistemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetCollaborationAnalysisTemplateOutputSchema },
        errorFactory: Operations.BatchGetCollaborationAnalysisTemplateApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Schema
   *
   * @remarks
   * Retrieves multiple schemas by their identifiers.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetSchemaApiError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetSchema(
    request: Operations.BatchGetSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetSchemaOutput, Operations.BatchGetSchemaApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/batch-schema"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => collaborationsBatchSchemaRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetSchemaOutputSchema },
        errorFactory: Operations.BatchGetSchemaApiError,
      },
      options,
    );
  }

  /**
   * Batch Get Schema Analysis Rule
   *
   * @remarks
   * Retrieves multiple analysis rule schemas.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetSchemaAnalysisRuleApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetSchemaAnalysisRule(
    request: Operations.BatchGetSchemaAnalysisRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetSchemaAnalysisRuleOutput, Operations.BatchGetSchemaAnalysisRuleApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/collaborations/{collaborationIdentifier}/batch-schema-analysis-rule",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => collaborationsBatchSchemaAnalysisRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetSchemaAnalysisRuleOutputSchema },
        errorFactory: Operations.BatchGetSchemaAnalysisRuleApiError,
      },
      options,
    );
  }

  /**
   * Delete Member
   *
   * @remarks
   * Removes the specified member from a collaboration. The removed member is placed in the Removed
   * status and can't interact with the collaboration. The removed member's data is inaccessible to
   * active members of the collaboration.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteMemberError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMember(
    request: Operations.DeleteMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteMemberError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/member/{accountId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          { name: "accountId", value: request.accountId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteMemberError,
      },
      options,
    );
  }

  /**
   * Disallow Intermediate Table
   *
   * @remarks
   * Marks an intermediate table as invalid when it references the caller's base table. The data
   * provider (base table owner) calls this operation, not the intermediate table owner. By default,
   * the operation also marks all descendant intermediate tables as invalid.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisallowIntermediateTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disallowIntermediateTable(
    request: Operations.DisallowIntermediateTableRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DisallowIntermediateTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/disallowIntermediateTable"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsDisallowIntermediateTableRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DisallowIntermediateTableError,
      },
      options,
    );
  }

  /**
   * Get Schema
   *
   * @remarks
   * Retrieves the schema for a relation within a collaboration.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSchemaError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSchema(
    request: Operations.GetSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSchemaOutput, Operations.GetSchemaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/schemas/{name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
          { name: "name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSchemaOutputSchema },
        errorFactory: Operations.GetSchemaError,
      },
      options,
    );
  }

  /**
   * List Collaboration Privacy Budgets
   *
   * @remarks
   * Returns an array that summarizes each privacy budget in a specified collaboration. The summary
   * includes the collaboration ARN, creation time, creating account, and privacy budget details.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCollaborationPrivacyBudgetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCollaborationPrivacyBudgets(
    request: Operations.ListCollaborationPrivacyBudgetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCollaborationPrivacyBudgetsOutput, Operations.ListCollaborationPrivacyBudgetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/privacybudgets"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
        ],
        query: [
          { name: "privacyBudgetType", value: request.privacyBudgetType, schema: privacyBudgetTypeSchema },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "accessBudgetResourceArn",
            value: request.accessBudgetResourceArn,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCollaborationPrivacyBudgetsOutputSchema },
        errorFactory: Operations.ListCollaborationPrivacyBudgetsError,
      },
      options,
    );
  }

  /**
   * List Intermediate Table Versions
   *
   * @remarks
   * Lists the version history of an intermediate table. Each call to PopulateIntermediateTable
   * creates a new version. We recommend using pagination to ensure that the operation returns
   * quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListIntermediateTableVersionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIntermediateTableVersions(
    request: Operations.ListIntermediateTableVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIntermediateTableVersionsOutput, Operations.ListIntermediateTableVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
          {
            name: "intermediateTableIdentifier",
            value: request.intermediateTableIdentifier,
            schema: s.string(),
          },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIntermediateTableVersionsOutputSchema },
        errorFactory: Operations.ListIntermediateTableVersionsError,
      },
      options,
    );
  }

  /**
   * List Members
   *
   * @remarks
   * Lists all members within a collaboration.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMembers(
    request: Operations.ListMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMembersOutput, Operations.ListMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/members"),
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
        success: { kind: "json", schema: listMembersOutputSchema },
        errorFactory: Operations.ListMembersError,
      },
      options,
    );
  }

  /**
   * List Privacy Budgets
   *
   * @remarks
   * Returns detailed information about the privacy budgets in a specified membership.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPrivacyBudgetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPrivacyBudgets(
    request: Operations.ListPrivacyBudgetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPrivacyBudgetsOutput, Operations.ListPrivacyBudgetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/privacybudgets"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [
          { name: "privacyBudgetType", value: request.privacyBudgetType, schema: privacyBudgetTypeSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "accessBudgetResourceArn",
            value: request.accessBudgetResourceArn,
            schema: s.optional(s.string()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPrivacyBudgetsOutputSchema },
        errorFactory: Operations.ListPrivacyBudgetsError,
      },
      options,
    );
  }

  /**
   * List Schemas
   *
   * @remarks
   * Lists the schemas for relations within a collaboration.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSchemasError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSchemas(
    request: Operations.ListSchemasRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSchemasOutput, Operations.ListSchemasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/collaborations/{collaborationIdentifier}/schemas"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "collaborationIdentifier", value: request.collaborationIdentifier, schema: s.string() },
        ],
        query: [
          {
            name: "schemaType",
            value: request.schemaType,
            schema: s.optional(s.lazy(() => schemaTypeSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSchemasOutputSchema },
        errorFactory: Operations.ListSchemasError,
      },
      options,
    );
  }

  /**
   * Populate Id Mapping Table
   *
   * @remarks
   * Defines the information that's necessary to populate an ID mapping table.
   *
   * @returns Success
   *
   * @throws {@link Operations.PopulateIdMappingTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  populateIdMappingTable(
    request: Operations.PopulateIdMappingTableRequest,
    options?: RequestOptions,
  ): ApiPromise<PopulateIdMappingTableOutput, Operations.PopulateIdMappingTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/idmappingtables/{idMappingTableIdentifier}/populate",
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
          schema: s.optional(s.lazy(() => membershipsIdmappingtablesPopulateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: populateIdMappingTableOutputSchema },
        errorFactory: Operations.PopulateIdMappingTableError,
      },
      options,
    );
  }

  /**
   * Populate Intermediate Table
   *
   * @remarks
   * Runs the stored query of an intermediate table and makes the results available for querying.
   * Each call creates a new version. Use GetProtectedQuery with the returned analysis ID to track
   * progress. Only the intermediate table owner can call this operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.PopulateIntermediateTableError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  populateIntermediateTable(
    request: Operations.PopulateIntermediateTableRequest,
    options?: RequestOptions,
  ): ApiPromise<PopulateIntermediateTableOutput, Operations.PopulateIntermediateTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/populate",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "intermediateTableIdentifier",
            value: request.intermediateTableIdentifier,
            schema: s.string(),
          },
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsIntermediateTablesPopulateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: populateIntermediateTableOutputSchema },
        errorFactory: Operations.PopulateIntermediateTableError,
      },
      options,
    );
  }

  /**
   * Preview Privacy Impact
   *
   * @remarks
   * An estimate of the number of aggregation functions that the member who can query can run given
   * epsilon and noise parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.PreviewPrivacyImpactError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCleanRoomsError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  previewPrivacyImpact(
    request: Operations.PreviewPrivacyImpactRequest,
    options?: RequestOptions,
  ): ApiPromise<PreviewPrivacyImpactOutput, Operations.PreviewPrivacyImpactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/memberships/{membershipIdentifier}/previewprivacyimpact"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "membershipIdentifier", value: request.membershipIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membershipsPreviewprivacyimpactRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: previewPrivacyImpactOutputSchema },
        errorFactory: Operations.PreviewPrivacyImpactError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type BatchGetCollaborationAnalysisTemplateRequest = {
    /**
     * A unique identifier for the collaboration that the analysis templates belong to. Currently
     * accepts collaboration ID.
     */
    collaborationIdentifier: string;
    body?: CollaborationsBatchAnalysistemplatesRequest;
  };

  export class BatchGetCollaborationAnalysisTemplateApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetCollaborationAnalysisTemplateApiError> = [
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

  export type BatchGetSchemaRequest = {
    /**
     * A unique identifier for the collaboration that the schemas belong to. Currently accepts
     * collaboration ID.
     */
    collaborationIdentifier: string;
    body?: CollaborationsBatchSchemaRequest;
  };

  export class BatchGetSchemaApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetSchemaApiError> = [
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

  export type BatchGetSchemaAnalysisRuleRequest = {
    /** The unique identifier of the collaboration that contains the schema analysis rule. */
    collaborationIdentifier: string;
    body?: CollaborationsBatchSchemaAnalysisRuleRequest;
  };

  export class BatchGetSchemaAnalysisRuleApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetSchemaAnalysisRuleApiError> = [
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

  export type DeleteMemberRequest = {
    /** The unique identifier for the associated collaboration. */
    collaborationIdentifier: string;
    /** The account ID of the member to remove. */
    accountId: string;
  };

  export class DeleteMemberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMemberError> = [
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

  export type DisallowIntermediateTableRequest = {
    /** The unique identifier of the membership that contains the intermediate table to disallow. */
    membershipIdentifier: string;
    body?: MembershipsDisallowIntermediateTableRequest;
  };

  export class DisallowIntermediateTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisallowIntermediateTableError> = [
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

  export type GetSchemaRequest = {
    /**
     * A unique identifier for the collaboration that the schema belongs to. Currently accepts a
     * collaboration ID.
     */
    collaborationIdentifier: string;
    /** The name of the relation to retrieve the schema for. */
    name: string;
  };

  export class GetSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSchemaError> = [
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

  export type ListCollaborationPrivacyBudgetsRequest = {
    /** A unique identifier for one of your collaborations. */
    collaborationIdentifier: string;
    /** Specifies the type of the privacy budget. */
    privacyBudgetType: PrivacyBudgetType;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a `nextToken` even if the
     * `maxResults` value has not been met.
     */
    maxResults?: number;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The Amazon Resource Name (ARN) of the Configured Table Association
     * (ConfiguredTableAssociation) used to filter privacy budgets.
     */
    accessBudgetResourceArn?: string;
  };

  export class ListCollaborationPrivacyBudgetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCollaborationPrivacyBudgetsError> = [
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

  export type ListIntermediateTableVersionsRequest = {
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
    /** The unique identifier of the intermediate table for which to list versions. */
    intermediateTableIdentifier: string;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a nextToken even if the
     * maxResults value has not been met.
     */
    maxResults?: number;
  };

  export class ListIntermediateTableVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIntermediateTableVersionsError> = [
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

  export type ListMembersRequest = {
    /** The identifier of the collaboration in which the members are listed. */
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

  export class ListMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMembersError> = [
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

  export type ListPrivacyBudgetsRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. The privacy budget is
     * retrieved from the collaboration that this membership belongs to. Accepts a membership ID.
     */
    membershipIdentifier: string;
    /** The privacy budget type. */
    privacyBudgetType: PrivacyBudgetType;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a `nextToken` even if the
     * `maxResults` value has not been met.
     */
    maxResults?: number;
    /**
     * The Amazon Resource Name (ARN) of the access budget resource to filter privacy budgets by.
     */
    accessBudgetResourceArn?: string;
  };

  export class ListPrivacyBudgetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPrivacyBudgetsError> = [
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

  export type ListSchemasRequest = {
    /**
     * A unique identifier for the collaboration that the schema belongs to. Currently accepts a
     * collaboration ID.
     */
    collaborationIdentifier: string;
    /** If present, filter schemas by schema type. */
    schemaType?: SchemaType;
    /** The pagination token that's used to fetch the next set of results. */
    nextToken?: string;
    /**
     * The maximum number of results that are returned for an API request call. The service chooses
     * a default number if you don't set one. The service might return a `nextToken` even if the
     * `maxResults` value has not been met.
     */
    maxResults?: number;
  };

  export class ListSchemasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSchemasError> = [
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

  export type PopulateIdMappingTableRequest = {
    /** The unique identifier of the ID mapping table that you want to populate. */
    idMappingTableIdentifier: string;
    /**
     * The unique identifier of the membership that contains the ID mapping table that you want to
     * populate.
     */
    membershipIdentifier: string;
    body?: MembershipsIdmappingtablesPopulateRequest;
  };

  export class PopulateIdMappingTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PopulateIdMappingTableError> = [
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

  export type PopulateIntermediateTableRequest = {
    /** The unique identifier of the intermediate table to populate. */
    intermediateTableIdentifier: string;
    /** The unique identifier of the membership that contains the intermediate table. */
    membershipIdentifier: string;
    body?: MembershipsIntermediateTablesPopulateRequest;
  };

  export class PopulateIntermediateTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PopulateIntermediateTableError> = [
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

  export type PreviewPrivacyImpactRequest = {
    /**
     * A unique identifier for one of your memberships for a collaboration. Accepts a membership ID.
     */
    membershipIdentifier: string;
    body?: MembershipsPreviewprivacyimpactRequest;
  };

  export class PreviewPrivacyImpactError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreviewPrivacyImpactError> = [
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
