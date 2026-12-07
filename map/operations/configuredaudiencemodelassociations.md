<!-- Generated file — do not edit; regenerated with the SDK. -->

# Configuredaudiencemodelassociations — operations

Accessor: `client.configuredaudiencemodelassociations` · Source: `src/resources/configuredaudiencemodelassociations.ts` · 7 operations · Request and error types: namespace `Configuredaudiencemodelassociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConfiguredAudienceModelAssociation

- **Signature**: `createConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise<CreateConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/configuredaudiencemodelassociations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConfiguredAudienceModelAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsConfiguredaudiencemodelassociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsConfiguredaudiencemodelassociationsRequest` | `membershipsConfiguredaudiencemodelassociationsRequestSchema` | `src/models/memberships-configuredaudiencemodelassociations-request.ts` |
| `CreateConfiguredAudienceModelAssociationOutput` | `createConfiguredAudienceModelAssociationOutputSchema` | `src/models/create-configured-audience-model-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConfiguredAudienceModelAssociation

- **Signature**: `deleteConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/configuredaudiencemodelassociations/{configuredAudienceModelAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredAudienceModelAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCollaborationConfiguredAudienceModelAssociation

- **Signature**: `getCollaborationConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise<GetCollaborationConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/configuredaudiencemodelassociations/{configuredAudienceModelAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCollaborationConfiguredAudienceModelAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `configuredAudienceModelAssociationIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCollaborationConfiguredAudienceModelAssociationOutput` | `getCollaborationConfiguredAudienceModelAssociationOutputSchema` | `src/models/get-collaboration-configured-audience-model-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConfiguredAudienceModelAssociation

- **Signature**: `getConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise<GetConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/configuredaudiencemodelassociations/{configuredAudienceModelAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConfiguredAudienceModelAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredAudienceModelAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConfiguredAudienceModelAssociationOutput` | `getConfiguredAudienceModelAssociationOutputSchema` | `src/models/get-configured-audience-model-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCollaborationConfiguredAudienceModelAssociations

- **Signature**: `listCollaborationConfiguredAudienceModelAssociations(request: Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsRequest, options?: RequestOptions): ApiPromise<ListCollaborationConfiguredAudienceModelAssociationsOutput, Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/configuredaudiencemodelassociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCollaborationConfiguredAudienceModelAssociationsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCollaborationConfiguredAudienceModelAssociationsOutput` | `listCollaborationConfiguredAudienceModelAssociationsOutputSchema` | `src/models/list-collaboration-configured-audience-model-associations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listConfiguredAudienceModelAssociations

- **Signature**: `listConfiguredAudienceModelAssociations(request: Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsRequest, options?: RequestOptions): ApiPromise<ListConfiguredAudienceModelAssociationsOutput, Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/configuredaudiencemodelassociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListConfiguredAudienceModelAssociationsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConfiguredAudienceModelAssociationsOutput` | `listConfiguredAudienceModelAssociationsOutputSchema` | `src/models/list-configured-audience-model-associations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConfiguredAudienceModelAssociation

- **Signature**: `updateConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise<UpdateConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/configuredaudiencemodelassociations/{configuredAudienceModelAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConfiguredAudienceModelAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredAudienceModelAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociation` | `membershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociationSchema` | `src/models/memberships-configuredaudiencemodelassociations-request-update-configured-audience-model-association.ts` |
| `UpdateConfiguredAudienceModelAssociationOutput` | `updateConfiguredAudienceModelAssociationOutputSchema` | `src/models/update-configured-audience-model-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

