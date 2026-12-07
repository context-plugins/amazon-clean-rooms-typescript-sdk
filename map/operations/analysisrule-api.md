<!-- Generated file — do not edit; regenerated with the SDK. -->

# AnalysisruleApi — operations

Accessor: `client.analysisruleApi` · Source: `src/resources/analysisrule-api.ts` · 13 operations · Request and error types: namespace `AnalysisruleApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-clean-rooms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConfiguredTableAnalysisRule

- **Signature**: `createConfiguredTableAnalysisRule(request: AnalysisruleApi.CreateConfiguredTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise<CreateConfiguredTableAnalysisRuleOutput, AnalysisruleApi.CreateConfiguredTableAnalysisRuleError>`
- **Wire**: `POST /configuredTables/{configuredTableIdentifier}/analysisRule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConfiguredTableAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.CreateConfiguredTableAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.CreateConfiguredTableAnalysisRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableIdentifier` | `path` | `string` | yes |
| `body` | `body` | `ConfiguredTablesAnalysisRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfiguredTablesAnalysisRuleRequest` | `configuredTablesAnalysisRuleRequestSchema` | `src/models/configured-tables-analysis-rule-request.ts` |
| `CreateConfiguredTableAnalysisRuleOutput` | `createConfiguredTableAnalysisRuleOutputSchema` | `src/models/create-configured-table-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createConfiguredTableAssociationAnalysisRule

- **Signature**: `createConfiguredTableAssociationAnalysisRule(request: AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleRequest, options?: RequestOptions): ApiPromise<CreateConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}/analysisRule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConfiguredTableAssociationAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `configuredTableAssociationIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsConfiguredTableAssociationsAnalysisRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsConfiguredTableAssociationsAnalysisRuleRequest` | `membershipsConfiguredTableAssociationsAnalysisRuleRequestSchema` | `src/models/memberships-configured-table-associations-analysis-rule-request.ts` |
| `CreateConfiguredTableAssociationAnalysisRuleOutput` | `createConfiguredTableAssociationAnalysisRuleOutputSchema` | `src/models/create-configured-table-association-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createIntermediateTableAnalysisRule

- **Signature**: `createIntermediateTableAnalysisRule(request: AnalysisruleApi.CreateIntermediateTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise<CreateIntermediateTableAnalysisRuleOutput, AnalysisruleApi.CreateIntermediateTableAnalysisRuleError>`
- **Wire**: `POST /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/analysisRule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIntermediateTableAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.CreateIntermediateTableAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.CreateIntermediateTableAnalysisRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `intermediateTableIdentifier` | `path` | `string` | yes |
| `body` | `body` | `MembershipsIntermediateTablesAnalysisRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembershipsIntermediateTablesAnalysisRuleRequest` | `membershipsIntermediateTablesAnalysisRuleRequestSchema` | `src/models/memberships-intermediate-tables-analysis-rule-request.ts` |
| `CreateIntermediateTableAnalysisRuleOutput` | `createIntermediateTableAnalysisRuleOutputSchema` | `src/models/create-intermediate-table-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConfiguredTableAnalysisRule

- **Signature**: `deleteConfiguredTableAnalysisRule(request: AnalysisruleApi.DeleteConfiguredTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError>`
- **Wire**: `DELETE /configuredTables/{configuredTableIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.DeleteConfiguredTableAnalysisRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeVariantUrhsjb` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeVariantUrhsjb` | `analysisRuleTypeVariantUrhsjbSchema` | `src/models/analysis-rule-type-variant-urhsjb.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConfiguredTableAssociationAnalysisRule

- **Signature**: `deleteConfiguredTableAssociationAnalysisRule(request: AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `configuredTableAssociationIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeVariantUrhsjb` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeVariantUrhsjb` | `analysisRuleTypeVariantUrhsjbSchema` | `src/models/analysis-rule-type-variant-urhsjb.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteIntermediateTableAnalysisRule

- **Signature**: `deleteIntermediateTableAnalysisRule(request: AnalysisruleApi.DeleteIntermediateTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError>`
- **Wire**: `DELETE /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.DeleteIntermediateTableAnalysisRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `intermediateTableIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeWithoutAggregation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeWithoutAggregation` | `analysisRuleTypeWithoutAggregationSchema` | `src/models/analysis-rule-type-without-aggregation.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConfiguredTableAnalysisRule

- **Signature**: `getConfiguredTableAnalysisRule(request: AnalysisruleApi.GetConfiguredTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise<GetConfiguredTableAnalysisRuleOutput, AnalysisruleApi.GetConfiguredTableAnalysisRuleError>`
- **Wire**: `GET /configuredTables/{configuredTableIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConfiguredTableAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.GetConfiguredTableAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.GetConfiguredTableAnalysisRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeVariantUrhsjb` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeVariantUrhsjb` | `analysisRuleTypeVariantUrhsjbSchema` | `src/models/analysis-rule-type-variant-urhsjb.ts` |
| `GetConfiguredTableAnalysisRuleOutput` | `getConfiguredTableAnalysisRuleOutputSchema` | `src/models/get-configured-table-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getConfiguredTableAssociationAnalysisRule

- **Signature**: `getConfiguredTableAssociationAnalysisRule(request: AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleRequest, options?: RequestOptions): ApiPromise<GetConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConfiguredTableAssociationAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `configuredTableAssociationIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeVariantUrhsjb` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeVariantUrhsjb` | `analysisRuleTypeVariantUrhsjbSchema` | `src/models/analysis-rule-type-variant-urhsjb.ts` |
| `GetConfiguredTableAssociationAnalysisRuleOutput` | `getConfiguredTableAssociationAnalysisRuleOutputSchema` | `src/models/get-configured-table-association-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getIntermediateTableAnalysisRule

- **Signature**: `getIntermediateTableAnalysisRule(request: AnalysisruleApi.GetIntermediateTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise<GetIntermediateTableAnalysisRuleOutput, AnalysisruleApi.GetIntermediateTableAnalysisRuleError>`
- **Wire**: `GET /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIntermediateTableAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.GetIntermediateTableAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.GetIntermediateTableAnalysisRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `intermediateTableIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeWithoutAggregation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeWithoutAggregation` | `analysisRuleTypeWithoutAggregationSchema` | `src/models/analysis-rule-type-without-aggregation.ts` |
| `GetIntermediateTableAnalysisRuleOutput` | `getIntermediateTableAnalysisRuleOutputSchema` | `src/models/get-intermediate-table-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSchemaAnalysisRule

- **Signature**: `getSchemaAnalysisRule(request: AnalysisruleApi.GetSchemaAnalysisRuleRequest, options?: RequestOptions): ApiPromise<GetSchemaAnalysisRuleOutput, AnalysisruleApi.GetSchemaAnalysisRuleError>`
- **Wire**: `GET /collaborations/{collaborationIdentifier}/schemas/{name}/analysisRule/{type}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSchemaAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.GetSchemaAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.GetSchemaAnalysisRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `collaborationIdentifier` | `path` | `string` | yes |
| `name` | `path` | `string` | yes |
| `type` | `path` | `TypeGetSchemaAnalysisRule` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeGetSchemaAnalysisRule` | `typeGetSchemaAnalysisRuleSchema` | `src/models/type-get-schema-analysis-rule.ts` |
| `GetSchemaAnalysisRuleOutput` | `getSchemaAnalysisRuleOutputSchema` | `src/models/get-schema-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConfiguredTableAnalysisRule

- **Signature**: `updateConfiguredTableAnalysisRule(request: AnalysisruleApi.UpdateConfiguredTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise<UpdateConfiguredTableAnalysisRuleOutput, AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError>`
- **Wire**: `PATCH /configuredTables/{configuredTableIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConfiguredTableAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.UpdateConfiguredTableAnalysisRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `configuredTableIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeVariantUrhsjb` | yes |
| `body` | `body` | `ConfiguredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRule` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeVariantUrhsjb` | `analysisRuleTypeVariantUrhsjbSchema` | `src/models/analysis-rule-type-variant-urhsjb.ts` |
| `ConfiguredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRule` | `configuredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRuleSchema` | `src/models/configured-tables-analysis-rule-request-update-configured-table-analysis-rule.ts` |
| `UpdateConfiguredTableAnalysisRuleOutput` | `updateConfiguredTableAnalysisRuleOutputSchema` | `src/models/update-configured-table-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConfiguredTableAssociationAnalysisRule

- **Signature**: `updateConfiguredTableAssociationAnalysisRule(request: AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleRequest, options?: RequestOptions): ApiPromise<UpdateConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/configuredTableAssociations/{configuredTableAssociationIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConfiguredTableAssociationAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `configuredTableAssociationIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeVariantUrhsjb` | yes |
| `body` | `body` | `MembershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeVariantUrhsjb` | `analysisRuleTypeVariantUrhsjbSchema` | `src/models/analysis-rule-type-variant-urhsjb.ts` |
| `MembershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequest` | `membershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequestSchema` | `src/models/memberships-configured-table-associations-analysis-rule-analysis-rule-type-request.ts` |
| `UpdateConfiguredTableAssociationAnalysisRuleOutput` | `updateConfiguredTableAssociationAnalysisRuleOutputSchema` | `src/models/update-configured-table-association-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateIntermediateTableAnalysisRule

- **Signature**: `updateIntermediateTableAnalysisRule(request: AnalysisruleApi.UpdateIntermediateTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise<UpdateIntermediateTableAnalysisRuleOutput, AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError>`
- **Wire**: `PATCH /memberships/{membershipIdentifier}/intermediateTables/{intermediateTableIdentifier}/analysisRule/{analysisRuleType}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateIntermediateTableAnalysisRuleOutput`
- **Error**: `AmazonCleanRoomsError` with `kind: "api"`, an instance of `AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnalysisruleApi.UpdateIntermediateTableAnalysisRuleRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `membershipIdentifier` | `path` | `string` | yes |
| `intermediateTableIdentifier` | `path` | `string` | yes |
| `analysisRuleType` | `path` | `AnalysisRuleTypeWithoutAggregation` | yes |
| `body` | `body` | `MembershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalysisRuleTypeWithoutAggregation` | `analysisRuleTypeWithoutAggregationSchema` | `src/models/analysis-rule-type-without-aggregation.ts` |
| `MembershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequest` | `membershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequestSchema` | `src/models/memberships-intermediate-tables-analysis-rule-analysis-rule-type-request.ts` |
| `UpdateIntermediateTableAnalysisRuleOutput` | `updateIntermediateTableAnalysisRuleOutputSchema` | `src/models/update-intermediate-table-analysis-rule-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

