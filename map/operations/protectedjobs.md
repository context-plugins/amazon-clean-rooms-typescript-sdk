<!-- Generated file — do not edit; regenerated with the SDK. -->

# Protectedjobs — operations

Accessor: `client.protectedjobs` · Source: `src/resources/protectedjobs.ts` · 4 operations · Request and error types: namespace `Protectedjobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getProtectedJob

- **Signature**: `getProtectedJob(request: Protectedjobs.GetProtectedJobRequest, options?: RequestOptions): ApiPromise<GetProtectedJobOutput, Protectedjobs.GetProtectedJobError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/protectedJobs/{protectedJobIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetProtectedJobOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Protectedjobs.GetProtectedJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Protectedjobs.GetProtectedJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `protectedJobIdentifier` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetProtectedJobOutput` | `getProtectedJobOutputSchema` | `src/models/get-protected-job-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listProtectedJobs

- **Signature**: `listProtectedJobs(request: Protectedjobs.ListProtectedJobsRequest, options?: RequestOptions): ApiPromise<ListProtectedJobsOutput, Protectedjobs.ListProtectedJobsError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/protectedJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListProtectedJobsOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Protectedjobs.ListProtectedJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Protectedjobs.ListProtectedJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `status` | `query` | `StatusListProtectedJobs` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListProtectedJobs` | `statusListProtectedJobsSchema` | `src/models/status-list-protected-jobs.ts` |
| `ListProtectedJobsOutput` | `listProtectedJobsOutputSchema` | `src/models/list-protected-jobs-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startProtectedJob

- **Signature**: `startProtectedJob(request: Protectedjobs.StartProtectedJobRequest, options?: RequestOptions): ApiPromise<StartProtectedJobOutput, Protectedjobs.StartProtectedJobError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/protectedJobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartProtectedJobOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Protectedjobs.StartProtectedJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Protectedjobs.StartProtectedJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsProtectedJobsRequestStartProtectedJob` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsProtectedJobsRequestStartProtectedJob` | `membershipsProtectedJobsRequestStartProtectedJobSchema` | `src/models/memberships-protected-jobs-request-start-protected-job.ts` |
| `StartProtectedJobOutput` | `startProtectedJobOutputSchema` | `src/models/start-protected-job-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateProtectedJob

- **Signature**: `updateProtectedJob(request: Protectedjobs.UpdateProtectedJobRequest, options?: RequestOptions): ApiPromise<UpdateProtectedJobOutput, Protectedjobs.UpdateProtectedJobError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/protectedJobs/{protectedJobIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProtectedJobOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `Protectedjobs.UpdateProtectedJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Protectedjobs.UpdateProtectedJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `protectedJobIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsProtectedJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsProtectedJobsRequest` | `membershipsProtectedJobsRequestSchema` | `src/models/memberships-protected-jobs-request.ts` |
| `UpdateProtectedJobOutput` | `updateProtectedJobOutputSchema` | `src/models/update-protected-job-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

