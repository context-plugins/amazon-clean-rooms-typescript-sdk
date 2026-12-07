<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProtectedQueries — operations

Accessor: `client.protectedQueries` · Source: `src/resources/protected-queries.ts` · 4 operations · Request and error types: namespace `ProtectedQueries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getProtectedQuery

- **Signature**: `getProtectedQuery(request: ProtectedQueries.GetProtectedQueryRequest, options?: RequestOptions): ApiPromise<GetProtectedQueryOutput, ProtectedQueries.GetProtectedQueryError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/protectedQueries/{protectedQueryIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProtectedQueryOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ProtectedQueries.GetProtectedQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProtectedQueries.GetProtectedQueryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `protectedQueryIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProtectedQueryOutput` | `getProtectedQueryOutputSchema` | `src/models/get-protected-query-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProtectedQueries

- **Signature**: `listProtectedQueries(request: ProtectedQueries.ListProtectedQueriesRequest, options?: RequestOptions): ApiPromise<ListProtectedQueriesOutput, ProtectedQueries.ListProtectedQueriesError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/protectedQueries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProtectedQueriesOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ProtectedQueries.ListProtectedQueriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProtectedQueries.ListProtectedQueriesRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `status` | `query` | `string` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListProtectedQueriesOutput` | `listProtectedQueriesOutputSchema` | `src/models/list-protected-queries-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startProtectedQuery

- **Signature**: `startProtectedQuery(request: ProtectedQueries.StartProtectedQueryRequest, options?: RequestOptions): ApiPromise<StartProtectedQueryOutput, ProtectedQueries.StartProtectedQueryError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/protectedQueries`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartProtectedQueryOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ProtectedQueries.StartProtectedQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProtectedQueries.StartProtectedQueryRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsProtectedQueriesRequestStartProtectedQuery` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsProtectedQueriesRequestStartProtectedQuery` | `membershipsProtectedQueriesRequestStartProtectedQuerySchema` | `src/models/memberships-protected-queries-request-start-protected-query.ts` |
| `StartProtectedQueryOutput` | `startProtectedQueryOutputSchema` | `src/models/start-protected-query-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateProtectedQuery

- **Signature**: `updateProtectedQuery(request: ProtectedQueries.UpdateProtectedQueryRequest, options?: RequestOptions): ApiPromise<UpdateProtectedQueryOutput, ProtectedQueries.UpdateProtectedQueryError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/protectedQueries/{protectedQueryIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProtectedQueryOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ProtectedQueries.UpdateProtectedQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProtectedQueries.UpdateProtectedQueryRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `protectedQueryIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsProtectedQueriesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsProtectedQueriesRequest` | `membershipsProtectedQueriesRequestSchema` | `src/models/memberships-protected-queries-request.ts` |
| `UpdateProtectedQueryOutput` | `updateProtectedQueryOutputSchema` | `src/models/update-protected-query-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

