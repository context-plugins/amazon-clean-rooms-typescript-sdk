<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConfiguredTables — operations

Accessor: `client.configuredTables` · Source: `src/resources/configured-tables.ts` · 5 operations · Request and error types: namespace `ConfiguredTables`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConfiguredTable

- **Signature**: `createConfiguredTable(request?: ConfiguredTables.CreateConfiguredTableRequest, options?: RequestOptions): ApiPromise<CreateConfiguredTableOutput, ConfiguredTables.CreateConfiguredTableError>`
- **Wire**: `POST /configuredTables`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConfiguredTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ConfiguredTables.CreateConfiguredTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfiguredTables.CreateConfiguredTableRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfiguredTablesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfiguredTablesRequest` | `configuredTablesRequestSchema` | `src/models/configured-tables-request.ts` |
| `CreateConfiguredTableOutput` | `createConfiguredTableOutputSchema` | `src/models/create-configured-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConfiguredTable

- **Signature**: `deleteConfiguredTable(request: ConfiguredTables.DeleteConfiguredTableRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ConfiguredTables.DeleteConfiguredTableError>`
- **Wire**: `DELETE /configuredTables/{configuredTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ConfiguredTables.DeleteConfiguredTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfiguredTables.DeleteConfiguredTableRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConfiguredTable

- **Signature**: `getConfiguredTable(request: ConfiguredTables.GetConfiguredTableRequest, options?: RequestOptions): ApiPromise<GetConfiguredTableOutput, ConfiguredTables.GetConfiguredTableError>`
- **Wire**: `GET /configuredTables/{configuredTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConfiguredTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ConfiguredTables.GetConfiguredTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfiguredTables.GetConfiguredTableRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConfiguredTableOutput` | `getConfiguredTableOutputSchema` | `src/models/get-configured-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listConfiguredTables

- **Signature**: `listConfiguredTables(request?: ConfiguredTables.ListConfiguredTablesRequest, options?: RequestOptions): ApiPromise<ListConfiguredTablesOutput, ConfiguredTables.ListConfiguredTablesError>`
- **Wire**: `GET /configuredTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListConfiguredTablesOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ConfiguredTables.ListConfiguredTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfiguredTables.ListConfiguredTablesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConfiguredTablesOutput` | `listConfiguredTablesOutputSchema` | `src/models/list-configured-tables-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConfiguredTable

- **Signature**: `updateConfiguredTable(request: ConfiguredTables.UpdateConfiguredTableRequest, options?: RequestOptions): ApiPromise<UpdateConfiguredTableOutput, ConfiguredTables.UpdateConfiguredTableError>`
- **Wire**: `PATCH /configuredTables/{configuredTableIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConfiguredTableOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `ConfiguredTables.UpdateConfiguredTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConfiguredTables.UpdateConfiguredTableRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableIdentifier` | `path` | `string` | yes |
| `body` | `body` | `ConfiguredTablesRequestUpdateConfiguredTable` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfiguredTablesRequestUpdateConfiguredTable` | `configuredTablesRequestUpdateConfiguredTableSchema` | `src/models/configured-tables-request-update-configured-table.ts` |
| `UpdateConfiguredTableOutput` | `updateConfiguredTableOutputSchema` | `src/models/update-configured-table-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

