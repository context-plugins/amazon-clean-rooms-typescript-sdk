<!-- Generated file — do not edit; regenerated with the SDK. -->

# Changerequests — operations

Accessor: `client.changerequests` · Source: `src/resources/changerequests.ts` · 4 operations · Request and error types: namespace `Changerequests`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCollaborationChangeRequest

- **Signature**: `createCollaborationChangeRequest(request: Changerequests.CreateCollaborationChangeRequestRequest, options?: RequestOptions): ApiPromise<CreateCollaborationChangeRequestOutput, Changerequests.CreateCollaborationChangeRequestError>`
- **Wire**: `POST /collaborations/{collaborationIdentifier}/changeRequests`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCollaborationChangeRequestOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Changerequests.CreateCollaborationChangeRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Changerequests.CreateCollaborationChangeRequestRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `body` | `body` | `CollaborationsChangeRequestsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CollaborationsChangeRequestsRequest` | `collaborationsChangeRequestsRequestSchema` | `src/models/collaborations-change-requests-request.ts` |
| `CreateCollaborationChangeRequestOutput` | `createCollaborationChangeRequestOutputSchema` | `src/models/create-collaboration-change-request-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCollaborationChangeRequest

- **Signature**: `getCollaborationChangeRequest(request: Changerequests.GetCollaborationChangeRequestRequest, options?: RequestOptions): ApiPromise<GetCollaborationChangeRequestOutput, Changerequests.GetCollaborationChangeRequestError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/changeRequests/{changeRequestIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCollaborationChangeRequestOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Changerequests.GetCollaborationChangeRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Changerequests.GetCollaborationChangeRequestRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `changeRequestIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCollaborationChangeRequestOutput` | `getCollaborationChangeRequestOutputSchema` | `src/models/get-collaboration-change-request-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCollaborationChangeRequests

- **Signature**: `listCollaborationChangeRequests(request: Changerequests.ListCollaborationChangeRequestsRequest, options?: RequestOptions): ApiPromise<ListCollaborationChangeRequestsOutput, Changerequests.ListCollaborationChangeRequestsError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/changeRequests`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCollaborationChangeRequestsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Changerequests.ListCollaborationChangeRequestsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Changerequests.ListCollaborationChangeRequestsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `status` | `query` | `StatusListCollaborationChangeRequests` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListCollaborationChangeRequests` | `statusListCollaborationChangeRequestsSchema` | `src/models/status-list-collaboration-change-requests.ts` |
| `ListCollaborationChangeRequestsOutput` | `listCollaborationChangeRequestsOutputSchema` | `src/models/list-collaboration-change-requests-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateCollaborationChangeRequest

- **Signature**: `updateCollaborationChangeRequest(request: Changerequests.UpdateCollaborationChangeRequestRequest, options?: RequestOptions): ApiPromise<UpdateCollaborationChangeRequestOutput, Changerequests.UpdateCollaborationChangeRequestError>`
- **Wire**: `PATCH /collaborations/{collaborationIdentifier}/changeRequests/{changeRequestIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCollaborationChangeRequestOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Changerequests.UpdateCollaborationChangeRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Changerequests.UpdateCollaborationChangeRequestRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `changeRequestIdentifier` | `path` | `string` | yes |
| `body` | `body` | `CollaborationsChangeRequestsRequestUpdateCollaborationChangeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CollaborationsChangeRequestsRequestUpdateCollaborationChangeRequest` | `collaborationsChangeRequestsRequestUpdateCollaborationChangeRequestSchema` | `src/models/collaborations-change-requests-request-update-collaboration-change-request.ts` |
| `UpdateCollaborationChangeRequestOutput` | `updateCollaborationChangeRequestOutputSchema` | `src/models/update-collaboration-change-request-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

