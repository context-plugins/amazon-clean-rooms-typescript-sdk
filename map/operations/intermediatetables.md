<!-- Generated file — do not edit; regenerated with the SDK. -->

# Intermediatetables — operations

Accessor: `client.intermediatetables` · Source: `src/resources/intermediatetables.ts` · 5 operations · Request and error types: namespace `Intermediatetables`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIntermediateTable

- **Signature**: `createIntermediateTable(request: Intermediatetables.CreateIntermediateTableRequest, options?: RequestOptions): ApiPromise<CreateIntermediateTableOutput, Intermediatetables.CreateIntermediateTableError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/intermediateTables`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIntermediateTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Intermediatetables.CreateIntermediateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Intermediatetables.CreateIntermediateTableRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIntermediateTablesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIntermediateTablesRequest` | `membershipsIntermediateTablesRequestSchema` | `src/models/memberships-intermediate-tables-request.ts` |
| `CreateIntermediateTableOutput` | `createIntermediateTableOutputSchema` | `src/models/create-intermediate-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteIntermediateTable

- **Signature**: `deleteIntermediateTable(request: Intermediatetables.DeleteIntermediateTableRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Intermediatetables.DeleteIntermediateTableError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Intermediatetables.DeleteIntermediateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Intermediatetables.DeleteIntermediateTableRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `intermediateTableIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getIntermediateTable

- **Signature**: `getIntermediateTable(request: Intermediatetables.GetIntermediateTableRequest, options?: RequestOptions): ApiPromise<GetIntermediateTableOutput, Intermediatetables.GetIntermediateTableError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIntermediateTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Intermediatetables.GetIntermediateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Intermediatetables.GetIntermediateTableRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `intermediateTableIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIntermediateTableOutput` | `getIntermediateTableOutputSchema` | `src/models/get-intermediate-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listIntermediateTables

- **Signature**: `listIntermediateTables(request: Intermediatetables.ListIntermediateTablesRequest, options?: RequestOptions): ApiPromise<ListIntermediateTablesOutput, Intermediatetables.ListIntermediateTablesError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/intermediateTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIntermediateTablesOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Intermediatetables.ListIntermediateTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Intermediatetables.ListIntermediateTablesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIntermediateTablesOutput` | `listIntermediateTablesOutputSchema` | `src/models/list-intermediate-tables-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateIntermediateTable

- **Signature**: `updateIntermediateTable(request: Intermediatetables.UpdateIntermediateTableRequest, options?: RequestOptions): ApiPromise<UpdateIntermediateTableOutput, Intermediatetables.UpdateIntermediateTableError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIntermediateTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Intermediatetables.UpdateIntermediateTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Intermediatetables.UpdateIntermediateTableRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `intermediateTableIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIntermediateTablesRequestUpdateIntermediateTable` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIntermediateTablesRequestUpdateIntermediateTable` | `membershipsIntermediateTablesRequestUpdateIntermediateTableSchema` | `src/models/memberships-intermediate-tables-request-update-intermediate-table.ts` |
| `UpdateIntermediateTableOutput` | `updateIntermediateTableOutputSchema` | `src/models/update-intermediate-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

