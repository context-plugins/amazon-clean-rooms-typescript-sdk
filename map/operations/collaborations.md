<!-- Generated file — do not edit; regenerated with the SDK. -->

# Collaborations — operations

Accessor: `client.collaborations` · Source: `src/resources/collaborations.ts` · 5 operations · Request and error types: namespace `Collaborations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCollaboration

- **Signature**: `createCollaboration(request?: Collaborations.CreateCollaborationRequest, options?: RequestOptions): ApiPromise<CreateCollaborationOutput, Collaborations.CreateCollaborationError>`
- **Wire**: `POST /collaborations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCollaborationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Collaborations.CreateCollaborationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collaborations.CreateCollaborationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CollaborationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CollaborationsRequest` | `collaborationsRequestSchema` | `src/models/collaborations-request.ts` |
| `CreateCollaborationOutput` | `createCollaborationOutputSchema` | `src/models/create-collaboration-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCollaboration

- **Signature**: `deleteCollaboration(request: Collaborations.DeleteCollaborationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Collaborations.DeleteCollaborationError>`
- **Wire**: `DELETE /collaborations/{collaborationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Collaborations.DeleteCollaborationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collaborations.DeleteCollaborationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCollaboration

- **Signature**: `getCollaboration(request: Collaborations.GetCollaborationRequest, options?: RequestOptions): ApiPromise<GetCollaborationOutput, Collaborations.GetCollaborationError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCollaborationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Collaborations.GetCollaborationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collaborations.GetCollaborationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCollaborationOutput` | `getCollaborationOutputSchema` | `src/models/get-collaboration-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCollaborations

- **Signature**: `listCollaborations(request?: Collaborations.ListCollaborationsRequest, options?: RequestOptions): ApiPromise<ListCollaborationsOutput, Collaborations.ListCollaborationsError>`
- **Wire**: `GET /collaborations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCollaborationsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Collaborations.ListCollaborationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collaborations.ListCollaborationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `memberStatus` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCollaborationsOutput` | `listCollaborationsOutputSchema` | `src/models/list-collaborations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateCollaboration

- **Signature**: `updateCollaboration(request: Collaborations.UpdateCollaborationRequest, options?: RequestOptions): ApiPromise<UpdateCollaborationOutput, Collaborations.UpdateCollaborationError>`
- **Wire**: `PATCH /collaborations/{collaborationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCollaborationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Collaborations.UpdateCollaborationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Collaborations.UpdateCollaborationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `body` | `body` | `CollaborationsRequestUpdateCollaboration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CollaborationsRequestUpdateCollaboration` | `collaborationsRequestUpdateCollaborationSchema` | `src/models/collaborations-request-update-collaboration.ts` |
| `UpdateCollaborationOutput` | `updateCollaborationOutputSchema` | `src/models/update-collaboration-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

