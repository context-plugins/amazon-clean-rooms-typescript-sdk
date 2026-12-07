<!-- Generated file — do not edit; regenerated with the SDK. -->

# Privacybudgettemplates — operations

Accessor: `client.privacybudgettemplates` · Source: `src/resources/privacybudgettemplates.ts` · 7 operations · Request and error types: namespace `Privacybudgettemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPrivacyBudgetTemplate

- **Signature**: `createPrivacyBudgetTemplate(request: Privacybudgettemplates.CreatePrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise<CreatePrivacyBudgetTemplateOutput, Privacybudgettemplates.CreatePrivacyBudgetTemplateError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/privacybudgettemplates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePrivacyBudgetTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Privacybudgettemplates.CreatePrivacyBudgetTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Privacybudgettemplates.CreatePrivacyBudgetTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsPrivacybudgettemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsPrivacybudgettemplatesRequest` | `membershipsPrivacybudgettemplatesRequestSchema` | `src/models/memberships-privacybudgettemplates-request.ts` |
| `CreatePrivacyBudgetTemplateOutput` | `createPrivacyBudgetTemplateOutputSchema` | `src/models/create-privacy-budget-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deletePrivacyBudgetTemplate

- **Signature**: `deletePrivacyBudgetTemplate(request: Privacybudgettemplates.DeletePrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Privacybudgettemplates.DeletePrivacyBudgetTemplateError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/privacybudgettemplates/{privacyBudgetTemplateIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Privacybudgettemplates.DeletePrivacyBudgetTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Privacybudgettemplates.DeletePrivacyBudgetTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `privacyBudgetTemplateIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCollaborationPrivacyBudgetTemplate

- **Signature**: `getCollaborationPrivacyBudgetTemplate(request: Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise<GetCollaborationPrivacyBudgetTemplateOutput, Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/privacybudgettemplates/{privacyBudgetTemplateIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCollaborationPrivacyBudgetTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `privacyBudgetTemplateIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCollaborationPrivacyBudgetTemplateOutput` | `getCollaborationPrivacyBudgetTemplateOutputSchema` | `src/models/get-collaboration-privacy-budget-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPrivacyBudgetTemplate

- **Signature**: `getPrivacyBudgetTemplate(request: Privacybudgettemplates.GetPrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise<GetPrivacyBudgetTemplateOutput, Privacybudgettemplates.GetPrivacyBudgetTemplateError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/privacybudgettemplates/{privacyBudgetTemplateIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPrivacyBudgetTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Privacybudgettemplates.GetPrivacyBudgetTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Privacybudgettemplates.GetPrivacyBudgetTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `privacyBudgetTemplateIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPrivacyBudgetTemplateOutput` | `getPrivacyBudgetTemplateOutputSchema` | `src/models/get-privacy-budget-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCollaborationPrivacyBudgetTemplates

- **Signature**: `listCollaborationPrivacyBudgetTemplates(request: Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesRequest, options?: RequestOptions): ApiPromise<ListCollaborationPrivacyBudgetTemplatesOutput, Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/privacybudgettemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCollaborationPrivacyBudgetTemplatesOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCollaborationPrivacyBudgetTemplatesOutput` | `listCollaborationPrivacyBudgetTemplatesOutputSchema` | `src/models/list-collaboration-privacy-budget-templates-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPrivacyBudgetTemplates

- **Signature**: `listPrivacyBudgetTemplates(request: Privacybudgettemplates.ListPrivacyBudgetTemplatesRequest, options?: RequestOptions): ApiPromise<ListPrivacyBudgetTemplatesOutput, Privacybudgettemplates.ListPrivacyBudgetTemplatesError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/privacybudgettemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListPrivacyBudgetTemplatesOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Privacybudgettemplates.ListPrivacyBudgetTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Privacybudgettemplates.ListPrivacyBudgetTemplatesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPrivacyBudgetTemplatesOutput` | `listPrivacyBudgetTemplatesOutputSchema` | `src/models/list-privacy-budget-templates-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updatePrivacyBudgetTemplate

- **Signature**: `updatePrivacyBudgetTemplate(request: Privacybudgettemplates.UpdatePrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise<UpdatePrivacyBudgetTemplateOutput, Privacybudgettemplates.UpdatePrivacyBudgetTemplateError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/privacybudgettemplates/{privacyBudgetTemplateIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePrivacyBudgetTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Privacybudgettemplates.UpdatePrivacyBudgetTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Privacybudgettemplates.UpdatePrivacyBudgetTemplateRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `privacyBudgetTemplateIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplate` | `membershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplateSchema` | `src/models/memberships-privacybudgettemplates-request-update-privacy-budget-template.ts` |
| `UpdatePrivacyBudgetTemplateOutput` | `updatePrivacyBudgetTemplateOutputSchema` | `src/models/update-privacy-budget-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

