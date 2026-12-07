<!-- Generated file — do not edit; regenerated with the SDK. -->

# Analysistemplates — operations

Accessor: `client.analysistemplates` · Source: `src/resources/analysistemplates.ts` · 7 operations · Request and error types: namespace `Analysistemplates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnalysisTemplate

- **Signature**: `createAnalysisTemplate(request: Analysistemplates.CreateAnalysisTemplateRequest, options?: RequestOptions): ApiPromise<CreateAnalysisTemplateOutput, Analysistemplates.CreateAnalysisTemplateError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/analysistemplates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateAnalysisTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysistemplates.CreateAnalysisTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysistemplates.CreateAnalysisTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsAnalysistemplatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsAnalysistemplatesRequest` | `membershipsAnalysistemplatesRequestSchema` | `src/models/memberships-analysistemplates-request.ts` |
| `CreateAnalysisTemplateOutput` | `createAnalysisTemplateOutputSchema` | `src/models/create-analysis-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteAnalysisTemplate

- **Signature**: `deleteAnalysisTemplate(request: Analysistemplates.DeleteAnalysisTemplateRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Analysistemplates.DeleteAnalysisTemplateError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/analysistemplates/{analysisTemplateIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysistemplates.DeleteAnalysisTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysistemplates.DeleteAnalysisTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `analysisTemplateIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getAnalysisTemplate

- **Signature**: `getAnalysisTemplate(request: Analysistemplates.GetAnalysisTemplateRequest, options?: RequestOptions): ApiPromise<GetAnalysisTemplateOutput, Analysistemplates.GetAnalysisTemplateError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/analysistemplates/{analysisTemplateIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAnalysisTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysistemplates.GetAnalysisTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysistemplates.GetAnalysisTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `analysisTemplateIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAnalysisTemplateOutput` | `getAnalysisTemplateOutputSchema` | `src/models/get-analysis-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCollaborationAnalysisTemplate

- **Signature**: `getCollaborationAnalysisTemplate(request: Analysistemplates.GetCollaborationAnalysisTemplateRequest, options?: RequestOptions): ApiPromise<GetCollaborationAnalysisTemplateOutput, Analysistemplates.GetCollaborationAnalysisTemplateError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/analysistemplates/{analysisTemplateArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCollaborationAnalysisTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysistemplates.GetCollaborationAnalysisTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysistemplates.GetCollaborationAnalysisTemplateRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `analysisTemplateArn` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCollaborationAnalysisTemplateOutput` | `getCollaborationAnalysisTemplateOutputSchema` | `src/models/get-collaboration-analysis-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAnalysisTemplates

- **Signature**: `listAnalysisTemplates(request: Analysistemplates.ListAnalysisTemplatesRequest, options?: RequestOptions): ApiPromise<ListAnalysisTemplatesOutput, Analysistemplates.ListAnalysisTemplatesError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/analysistemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAnalysisTemplatesOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysistemplates.ListAnalysisTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysistemplates.ListAnalysisTemplatesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAnalysisTemplatesOutput` | `listAnalysisTemplatesOutputSchema` | `src/models/list-analysis-templates-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCollaborationAnalysisTemplates

- **Signature**: `listCollaborationAnalysisTemplates(request: Analysistemplates.ListCollaborationAnalysisTemplatesRequest, options?: RequestOptions): ApiPromise<ListCollaborationAnalysisTemplatesOutput, Analysistemplates.ListCollaborationAnalysisTemplatesError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/analysistemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCollaborationAnalysisTemplatesOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysistemplates.ListCollaborationAnalysisTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysistemplates.ListCollaborationAnalysisTemplatesRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCollaborationAnalysisTemplatesOutput` | `listCollaborationAnalysisTemplatesOutputSchema` | `src/models/list-collaboration-analysis-templates-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateAnalysisTemplate

- **Signature**: `updateAnalysisTemplate(request: Analysistemplates.UpdateAnalysisTemplateRequest, options?: RequestOptions): ApiPromise<UpdateAnalysisTemplateOutput, Analysistemplates.UpdateAnalysisTemplateError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/analysistemplates/{analysisTemplateIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateAnalysisTemplateOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysistemplates.UpdateAnalysisTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysistemplates.UpdateAnalysisTemplateRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `analysisTemplateIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsAnalysistemplatesRequestUpdateAnalysisTemplate` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsAnalysistemplatesRequestUpdateAnalysisTemplate` | `membershipsAnalysistemplatesRequestUpdateAnalysisTemplateSchema` | `src/models/memberships-analysistemplates-request-update-analysis-template.ts` |
| `UpdateAnalysisTemplateOutput` | `updateAnalysisTemplateOutputSchema` | `src/models/update-analysis-template-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

