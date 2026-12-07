<!-- Generated file — do not edit; regenerated with the SDK. -->

# Idnamespaceassociations — operations

Accessor: `client.idnamespaceassociations` · Source: `src/resources/idnamespaceassociations.ts` · 7 operations · Request and error types: namespace `Idnamespaceassociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIdNamespaceAssociation

- **Signature**: `createIdNamespaceAssociation(request: Idnamespaceassociations.CreateIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise<CreateIdNamespaceAssociationOutput, Idnamespaceassociations.CreateIdNamespaceAssociationError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/idnamespaceassociations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIdNamespaceAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idnamespaceassociations.CreateIdNamespaceAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaceassociations.CreateIdNamespaceAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIdnamespaceassociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIdnamespaceassociationsRequest` | `membershipsIdnamespaceassociationsRequestSchema` | `src/models/memberships-idnamespaceassociations-request.ts` |
| `CreateIdNamespaceAssociationOutput` | `createIdNamespaceAssociationOutputSchema` | `src/models/create-id-namespace-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteIdNamespaceAssociation

- **Signature**: `deleteIdNamespaceAssociation(request: Idnamespaceassociations.DeleteIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Idnamespaceassociations.DeleteIdNamespaceAssociationError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/idnamespaceassociations/{idNamespaceAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idnamespaceassociations.DeleteIdNamespaceAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaceassociations.DeleteIdNamespaceAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idNamespaceAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCollaborationIdNamespaceAssociation

- **Signature**: `getCollaborationIdNamespaceAssociation(request: Idnamespaceassociations.GetCollaborationIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise<GetCollaborationIdNamespaceAssociationOutput, Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/idnamespaceassociations/{idNamespaceAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCollaborationIdNamespaceAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaceassociations.GetCollaborationIdNamespaceAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `idNamespaceAssociationIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCollaborationIdNamespaceAssociationOutput` | `getCollaborationIdNamespaceAssociationOutputSchema` | `src/models/get-collaboration-id-namespace-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getIdNamespaceAssociation

- **Signature**: `getIdNamespaceAssociation(request: Idnamespaceassociations.GetIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise<GetIdNamespaceAssociationOutput, Idnamespaceassociations.GetIdNamespaceAssociationError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/idnamespaceassociations/{idNamespaceAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIdNamespaceAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idnamespaceassociations.GetIdNamespaceAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaceassociations.GetIdNamespaceAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idNamespaceAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIdNamespaceAssociationOutput` | `getIdNamespaceAssociationOutputSchema` | `src/models/get-id-namespace-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCollaborationIdNamespaceAssociations

- **Signature**: `listCollaborationIdNamespaceAssociations(request: Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsRequest, options?: RequestOptions): ApiPromise<ListCollaborationIdNamespaceAssociationsOutput, Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/idnamespaceassociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCollaborationIdNamespaceAssociationsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCollaborationIdNamespaceAssociationsOutput` | `listCollaborationIdNamespaceAssociationsOutputSchema` | `src/models/list-collaboration-id-namespace-associations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listIdNamespaceAssociations

- **Signature**: `listIdNamespaceAssociations(request: Idnamespaceassociations.ListIdNamespaceAssociationsRequest, options?: RequestOptions): ApiPromise<ListIdNamespaceAssociationsOutput, Idnamespaceassociations.ListIdNamespaceAssociationsError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/idnamespaceassociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIdNamespaceAssociationsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idnamespaceassociations.ListIdNamespaceAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaceassociations.ListIdNamespaceAssociationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIdNamespaceAssociationsOutput` | `listIdNamespaceAssociationsOutputSchema` | `src/models/list-id-namespace-associations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateIdNamespaceAssociation

- **Signature**: `updateIdNamespaceAssociation(request: Idnamespaceassociations.UpdateIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise<UpdateIdNamespaceAssociationOutput, Idnamespaceassociations.UpdateIdNamespaceAssociationError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/idnamespaceassociations/{idNamespaceAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIdNamespaceAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Idnamespaceassociations.UpdateIdNamespaceAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Idnamespaceassociations.UpdateIdNamespaceAssociationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `idNamespaceAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociation` | `membershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociationSchema` | `src/models/memberships-idnamespaceassociations-request-update-id-namespace-association.ts` |
| `UpdateIdNamespaceAssociationOutput` | `updateIdNamespaceAssociationOutputSchema` | `src/models/update-id-namespace-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

