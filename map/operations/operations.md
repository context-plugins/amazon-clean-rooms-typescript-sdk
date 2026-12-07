<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 14 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetCollaborationAnalysisTemplate

- **Signature**: `batchGetCollaborationAnalysisTemplate(request: Operations.BatchGetCollaborationAnalysisTemplateRequest, options?: RequestOptions): ApiPromise<BatchGetCollaborationAnalysisTemplateOutput, Operations.BatchGetCollaborationAnalysisTemplateApiError>`
- **Wire**: `POST /collaborations/{collaborationIdentifier}/batch-analysistemplates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetCollaborationAnalysisTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.BatchGetCollaborationAnalysisTemplateApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetCollaborationAnalysisTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `body` | `body` | `CollaborationsBatchAnalysistemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CollaborationsBatchAnalysistemplatesRequest` | `collaborationsBatchAnalysistemplatesRequestSchema` | `src/models/collaborations-batch-analysistemplates-request.ts` |
| `BatchGetCollaborationAnalysisTemplateOutput` | `batchGetCollaborationAnalysisTemplateOutputSchema` | `src/models/batch-get-collaboration-analysis-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetSchema

- **Signature**: `batchGetSchema(request: Operations.BatchGetSchemaRequest, options?: RequestOptions): ApiPromise<BatchGetSchemaOutput, Operations.BatchGetSchemaApiError>`
- **Wire**: `POST /collaborations/{collaborationIdentifier}/batch-schema`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetSchemaOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.BatchGetSchemaApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetSchemaRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `body` | `body` | `CollaborationsBatchSchemaRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CollaborationsBatchSchemaRequest` | `collaborationsBatchSchemaRequestSchema` | `src/models/collaborations-batch-schema-request.ts` |
| `BatchGetSchemaOutput` | `batchGetSchemaOutputSchema` | `src/models/batch-get-schema-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchGetSchemaAnalysisRule

- **Signature**: `batchGetSchemaAnalysisRule(request: Operations.BatchGetSchemaAnalysisRuleRequest, options?: RequestOptions): ApiPromise<BatchGetSchemaAnalysisRuleOutput, Operations.BatchGetSchemaAnalysisRuleApiError>`
- **Wire**: `POST /collaborations/{collaborationIdentifier}/batch-schema-analysis-rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetSchemaAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.BatchGetSchemaAnalysisRuleApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetSchemaAnalysisRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `body` | `body` | `CollaborationsBatchSchemaAnalysisRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CollaborationsBatchSchemaAnalysisRuleRequest` | `collaborationsBatchSchemaAnalysisRuleRequestSchema` | `src/models/collaborations-batch-schema-analysis-rule-request.ts` |
| `BatchGetSchemaAnalysisRuleOutput` | `batchGetSchemaAnalysisRuleOutputSchema` | `src/models/batch-get-schema-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteMember

- **Signature**: `deleteMember(request: Operations.DeleteMemberRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteMemberError>`
- **Wire**: `DELETE /collaborations/{collaborationIdentifier}/member/{accountId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.DeleteMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteMemberRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `accountId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disallowIntermediateTable

- **Signature**: `disallowIntermediateTable(request: Operations.DisallowIntermediateTableRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DisallowIntermediateTableError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/disallowIntermediateTable`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.DisallowIntermediateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisallowIntermediateTableRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsDisallowIntermediateTableRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsDisallowIntermediateTableRequest` | `membershipsDisallowIntermediateTableRequestSchema` | `src/models/memberships-disallow-intermediate-table-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSchema

- **Signature**: `getSchema(request: Operations.GetSchemaRequest, options?: RequestOptions): ApiPromise<GetSchemaOutput, Operations.GetSchemaError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/schemas/{name}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSchemaOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.GetSchemaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSchemaRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSchemaOutput` | `getSchemaOutputSchema` | `src/models/get-schema-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCollaborationPrivacyBudgets

- **Signature**: `listCollaborationPrivacyBudgets(request: Operations.ListCollaborationPrivacyBudgetsRequest, options?: RequestOptions): ApiPromise<ListCollaborationPrivacyBudgetsOutput, Operations.ListCollaborationPrivacyBudgetsError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/privacybudgets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCollaborationPrivacyBudgetsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.ListCollaborationPrivacyBudgetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCollaborationPrivacyBudgetsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `privacyBudgetType` | `query` | `PrivacyBudgetType` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `accessBudgetResourceArn` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PrivacyBudgetType` | `privacyBudgetTypeSchema` | `src/models/privacy-budget-type.ts` |
| `ListCollaborationPrivacyBudgetsOutput` | `listCollaborationPrivacyBudgetsOutputSchema` | `src/models/list-collaboration-privacy-budgets-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listIntermediateTableVersions

- **Signature**: `listIntermediateTableVersions(request: Operations.ListIntermediateTableVersionsRequest, options?: RequestOptions): ApiPromise<ListIntermediateTableVersionsOutput, Operations.ListIntermediateTableVersionsError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/versions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIntermediateTableVersionsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.ListIntermediateTableVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListIntermediateTableVersionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `intermediateTableIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIntermediateTableVersionsOutput` | `listIntermediateTableVersionsOutputSchema` | `src/models/list-intermediate-table-versions-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMembers

- **Signature**: `listMembers(request: Operations.ListMembersRequest, options?: RequestOptions): ApiPromise<ListMembersOutput, Operations.ListMembersError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/members`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListMembersOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.ListMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListMembersRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListMembersOutput` | `listMembersOutputSchema` | `src/models/list-members-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPrivacyBudgets

- **Signature**: `listPrivacyBudgets(request: Operations.ListPrivacyBudgetsRequest, options?: RequestOptions): ApiPromise<ListPrivacyBudgetsOutput, Operations.ListPrivacyBudgetsError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/privacybudgets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPrivacyBudgetsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.ListPrivacyBudgetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPrivacyBudgetsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `privacyBudgetType` | `query` | `PrivacyBudgetType` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `accessBudgetResourceArn` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PrivacyBudgetType` | `privacyBudgetTypeSchema` | `src/models/privacy-budget-type.ts` |
| `ListPrivacyBudgetsOutput` | `listPrivacyBudgetsOutputSchema` | `src/models/list-privacy-budgets-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSchemas

- **Signature**: `listSchemas(request: Operations.ListSchemasRequest, options?: RequestOptions): ApiPromise<ListSchemasOutput, Operations.ListSchemasError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/schemas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSchemasOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.ListSchemasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSchemasRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `schemaType` | `query` | `SchemaType` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SchemaType` | `schemaTypeSchema` | `src/models/schema-type.ts` |
| `ListSchemasOutput` | `listSchemasOutputSchema` | `src/models/list-schemas-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### populateIdMappingTable

- **Signature**: `populateIdMappingTable(request: Operations.PopulateIdMappingTableRequest, options?: RequestOptions): ApiPromise<PopulateIdMappingTableOutput, Operations.PopulateIdMappingTableError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/idmappingtables/{idMappingTableIdentifier}/populate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PopulateIdMappingTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.PopulateIdMappingTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PopulateIdMappingTableRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idMappingTableIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIdmappingtablesPopulateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIdmappingtablesPopulateRequest` | `membershipsIdmappingtablesPopulateRequestSchema` | `src/models/memberships-idmappingtables-populate-request.ts` |
| `PopulateIdMappingTableOutput` | `populateIdMappingTableOutputSchema` | `src/models/populate-id-mapping-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### populateIntermediateTable

- **Signature**: `populateIntermediateTable(request: Operations.PopulateIntermediateTableRequest, options?: RequestOptions): ApiPromise<PopulateIntermediateTableOutput, Operations.PopulateIntermediateTableError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/populate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PopulateIntermediateTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.PopulateIntermediateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PopulateIntermediateTableRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `intermediateTableIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIntermediateTablesPopulateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIntermediateTablesPopulateRequest` | `membershipsIntermediateTablesPopulateRequestSchema` | `src/models/memberships-intermediate-tables-populate-request.ts` |
| `PopulateIntermediateTableOutput` | `populateIntermediateTableOutputSchema` | `src/models/populate-intermediate-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### previewPrivacyImpact

- **Signature**: `previewPrivacyImpact(request: Operations.PreviewPrivacyImpactRequest, options?: RequestOptions): ApiPromise<PreviewPrivacyImpactOutput, Operations.PreviewPrivacyImpactError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/previewprivacyimpact`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PreviewPrivacyImpactOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Operations.PreviewPrivacyImpactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PreviewPrivacyImpactRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsPreviewprivacyimpactRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsPreviewprivacyimpactRequest` | `membershipsPreviewprivacyimpactRequestSchema` | `src/models/memberships-previewprivacyimpact-request.ts` |
| `PreviewPrivacyImpactOutput` | `previewPrivacyImpactOutputSchema` | `src/models/preview-privacy-impact-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

