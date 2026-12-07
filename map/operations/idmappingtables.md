<!-- Generated file — do not edit; regenerated with the SDK. -->

# Idmappingtables — operations

Accessor: `client.idmappingtables` · Source: `src/resources/idmappingtables.ts` · 5 operations · Request and error types: namespace `Idmappingtables`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIdMappingTable

- **Signature**: `createIdMappingTable(request: Idmappingtables.CreateIdMappingTableRequest, options?: RequestOptions): ApiPromise<CreateIdMappingTableOutput, Idmappingtables.CreateIdMappingTableError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/idmappingtables`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIdMappingTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idmappingtables.CreateIdMappingTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingtables.CreateIdMappingTableRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIdmappingtablesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIdmappingtablesRequest` | `membershipsIdmappingtablesRequestSchema` | `src/models/memberships-idmappingtables-request.ts` |
| `CreateIdMappingTableOutput` | `createIdMappingTableOutputSchema` | `src/models/create-id-mapping-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteIdMappingTable

- **Signature**: `deleteIdMappingTable(request: Idmappingtables.DeleteIdMappingTableRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Idmappingtables.DeleteIdMappingTableError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/idmappingtables/{idMappingTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idmappingtables.DeleteIdMappingTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingtables.DeleteIdMappingTableRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idMappingTableIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getIdMappingTable

- **Signature**: `getIdMappingTable(request: Idmappingtables.GetIdMappingTableRequest, options?: RequestOptions): ApiPromise<GetIdMappingTableOutput, Idmappingtables.GetIdMappingTableError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/idmappingtables/{idMappingTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIdMappingTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idmappingtables.GetIdMappingTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingtables.GetIdMappingTableRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idMappingTableIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIdMappingTableOutput` | `getIdMappingTableOutputSchema` | `src/models/get-id-mapping-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listIdMappingTables

- **Signature**: `listIdMappingTables(request: Idmappingtables.ListIdMappingTablesRequest, options?: RequestOptions): ApiPromise<ListIdMappingTablesOutput, Idmappingtables.ListIdMappingTablesError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/idmappingtables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIdMappingTablesOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idmappingtables.ListIdMappingTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingtables.ListIdMappingTablesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIdMappingTablesOutput` | `listIdMappingTablesOutputSchema` | `src/models/list-id-mapping-tables-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateIdMappingTable

- **Signature**: `updateIdMappingTable(request: Idmappingtables.UpdateIdMappingTableRequest, options?: RequestOptions): ApiPromise<UpdateIdMappingTableOutput, Idmappingtables.UpdateIdMappingTableError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/idmappingtables/{idMappingTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIdMappingTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idmappingtables.UpdateIdMappingTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idmappingtables.UpdateIdMappingTableRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idMappingTableIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIdmappingtablesRequestUpdateIdMappingTable` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIdmappingtablesRequestUpdateIdMappingTable` | `membershipsIdmappingtablesRequestUpdateIdMappingTableSchema` | `src/models/memberships-idmappingtables-request-update-id-mapping-table.ts` |
| `UpdateIdMappingTableOutput` | `updateIdMappingTableOutputSchema` | `src/models/update-id-mapping-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

