<!-- Generated file — do not edit; regenerated with the SDK. -->

# Analysislogexports — operations

Accessor: `client.analysislogexports` · Source: `src/resources/analysislogexports.ts` · 3 operations · Request and error types: namespace `Analysislogexports`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAnalysisLogExport

- **Signature**: `getAnalysisLogExport(request: Analysislogexports.GetAnalysisLogExportRequest, options?: RequestOptions): ApiPromise<GetAnalysisLogExportOutput, Analysislogexports.GetAnalysisLogExportError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/analysislogexports/{analysisLogExportIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAnalysisLogExportOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysislogexports.GetAnalysisLogExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysislogexports.GetAnalysisLogExportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `analysisLogExportIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAnalysisLogExportOutput` | `getAnalysisLogExportOutputSchema` | `src/models/get-analysis-log-export-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAnalysisLogExports

- **Signature**: `listAnalysisLogExports(request: Analysislogexports.ListAnalysisLogExportsRequest, options?: RequestOptions): ApiPromise<ListAnalysisLogExportsOutput, Analysislogexports.ListAnalysisLogExportsError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/analysislogexports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAnalysisLogExportsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysislogexports.ListAnalysisLogExportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysislogexports.ListAnalysisLogExportsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `analysisIdentifier` | `query` | `string` | no |
| `status` | `query` | `StatusListAnalysisLogExports` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListAnalysisLogExports` | `statusListAnalysisLogExportsSchema` | `src/models/status-list-analysis-log-exports.ts` |
| `ListAnalysisLogExportsOutput` | `listAnalysisLogExportsOutputSchema` | `src/models/list-analysis-log-exports-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startAnalysisLogExport

- **Signature**: `startAnalysisLogExport(request: Analysislogexports.StartAnalysisLogExportRequest, options?: RequestOptions): ApiPromise<StartAnalysisLogExportOutput, Analysislogexports.StartAnalysisLogExportError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/analysislogexports`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartAnalysisLogExportOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Analysislogexports.StartAnalysisLogExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analysislogexports.StartAnalysisLogExportRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsAnalysislogexportsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsAnalysislogexportsRequest` | `membershipsAnalysislogexportsRequestSchema` | `src/models/memberships-analysislogexports-request.ts` |
| `StartAnalysisLogExportOutput` | `startAnalysisLogExportOutputSchema` | `src/models/start-analysis-log-export-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

