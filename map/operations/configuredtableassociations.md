<!-- Generated file — do not edit; regenerated with the SDK. -->

# Configuredtableassociations — operations

Accessor: `client.configuredtableassociations` · Source: `src/resources/configuredtableassociations.ts` · 5 operations · Request and error types: namespace `Configuredtableassociations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConfiguredTableAssociation

- **Signature**: `createConfiguredTableAssociation(request: Configuredtableassociations.CreateConfiguredTableAssociationRequest, options?: RequestOptions): ApiPromise<CreateConfiguredTableAssociationOutput, Configuredtableassociations.CreateConfiguredTableAssociationError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/configuredTableAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConfiguredTableAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredtableassociations.CreateConfiguredTableAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredtableassociations.CreateConfiguredTableAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsConfiguredTableAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsConfiguredTableAssociationsRequest` | `membershipsConfiguredTableAssociationsRequestSchema` | `src/models/memberships-configured-table-associations-request.ts` |
| `CreateConfiguredTableAssociationOutput` | `createConfiguredTableAssociationOutputSchema` | `src/models/create-configured-table-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConfiguredTableAssociation

- **Signature**: `deleteConfiguredTableAssociation(request: Configuredtableassociations.DeleteConfiguredTableAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Configuredtableassociations.DeleteConfiguredTableAssociationError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredtableassociations.DeleteConfiguredTableAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredtableassociations.DeleteConfiguredTableAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConfiguredTableAssociation

- **Signature**: `getConfiguredTableAssociation(request: Configuredtableassociations.GetConfiguredTableAssociationRequest, options?: RequestOptions): ApiPromise<GetConfiguredTableAssociationOutput, Configuredtableassociations.GetConfiguredTableAssociationError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConfiguredTableAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredtableassociations.GetConfiguredTableAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredtableassociations.GetConfiguredTableAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConfiguredTableAssociationOutput` | `getConfiguredTableAssociationOutputSchema` | `src/models/get-configured-table-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listConfiguredTableAssociations

- **Signature**: `listConfiguredTableAssociations(request: Configuredtableassociations.ListConfiguredTableAssociationsRequest, options?: RequestOptions): ApiPromise<ListConfiguredTableAssociationsOutput, Configuredtableassociations.ListConfiguredTableAssociationsError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/configuredTableAssociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListConfiguredTableAssociationsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredtableassociations.ListConfiguredTableAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredtableassociations.ListConfiguredTableAssociationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListConfiguredTableAssociationsOutput` | `listConfiguredTableAssociationsOutputSchema` | `src/models/list-configured-table-associations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConfiguredTableAssociation

- **Signature**: `updateConfiguredTableAssociation(request: Configuredtableassociations.UpdateConfiguredTableAssociationRequest, options?: RequestOptions): ApiPromise<UpdateConfiguredTableAssociationOutput, Configuredtableassociations.UpdateConfiguredTableAssociationError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConfiguredTableAssociationOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Configuredtableassociations.UpdateConfiguredTableAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuredtableassociations.UpdateConfiguredTableAssociationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableAssociationIdentifier` | `path` | `string` | yes |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociation` | `membershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociationSchema` | `src/models/memberships-configured-table-associations-request-update-configured-table-association.ts` |
| `UpdateConfiguredTableAssociationOutput` | `updateConfiguredTableAssociationOutputSchema` | `src/models/update-configured-table-association-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

