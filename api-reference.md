# Reference

> Source: [AmazonCleanRoomsClient](src/client.ts)

## Analysislogexports

> Source: [Analysislogexports](src/resources/analysislogexports.ts)

<details>
<summary><code>getAnalysisLogExport(request: Analysislogexports.GetAnalysisLogExportRequest, options?: RequestOptions): ApiPromise&lt;GetAnalysisLogExportOutput, Analysislogexports.GetAnalysisLogExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an analysis log export, including its current status and, if the export failed, the reason for the failure. Poll this operation until the status is SUCCESS or FAILED. An export can't be canceled after it starts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysislogexports.getAnalysisLogExport({
    membershipIdentifier: "some example string",
    analysisLogExportIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetAnalysisLogExportOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysislogexports.GetAnalysisLogExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysislogexports
  .getAnalysisLogExport({
    membershipIdentifier: "some example string",
    analysisLogExportIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAnalysisLogExportOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership that the analysis log export belongs to. Currently accepts the membership ID. |
| <code>analysisLogExportIdentifier</code> | <code>string</code> | The unique identifier of the analysis log export to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysislogexports.getAnalysisLogExport(request)`

- **OnSuccess**: <code>[GetAnalysisLogExportOutput](src/models/get-analysis-log-export-output.ts)</code>
- **OnError**: throws <code>[Analysislogexports.GetAnalysisLogExportError](src/resources/analysislogexports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysislogexports.getAnalysisLogExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAnalysisLogExportOutput, Analysislogexports.GetAnalysisLogExportError&gt;</code>, with `result.value` of type <code>[GetAnalysisLogExportOutput](src/models/get-analysis-log-export-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnalysisLogExports(request: Analysislogexports.ListAnalysisLogExportsRequest, options?: RequestOptions): ApiPromise&lt;ListAnalysisLogExportsOutput, Analysislogexports.ListAnalysisLogExportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists analysis log exports, sorted by the most recent export. Results are paginated. Use the nextToken parameter to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysislogexports.listAnalysisLogExports({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListAnalysisLogExportsOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysislogexports.ListAnalysisLogExportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysislogexports
  .listAnalysisLogExports({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAnalysisLogExportsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership to list analysis log exports for. Currently accepts the membership ID. |
| <code>analysisIdentifier?</code> | <code>string</code> | A filter on the unique identifier of the protected query that the analysis logs were exported for. |
| <code>status?</code> | <code>[StatusListAnalysisLogExports](src/models/status-list-analysis-log-exports.ts)</code> | A filter on the status of the analysis log export. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a nextToken even if the maxResults value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysislogexports.listAnalysisLogExports(request)`

- **OnSuccess**: <code>[ListAnalysisLogExportsOutput](src/models/list-analysis-log-exports-output.ts)</code>
- **OnError**: throws <code>[Analysislogexports.ListAnalysisLogExportsError](src/resources/analysislogexports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysislogexports.listAnalysisLogExports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAnalysisLogExportsOutput, Analysislogexports.ListAnalysisLogExportsError&gt;</code>, with `result.value` of type <code>[ListAnalysisLogExportsOutput](src/models/list-analysis-log-exports-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAnalysisLogExport(request: Analysislogexports.StartAnalysisLogExportRequest, options?: RequestOptions): ApiPromise&lt;StartAnalysisLogExportOutput, Analysislogexports.StartAnalysisLogExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an export of the Apache Spark logs for a protected query to an Amazon S3 bucket that you own. Use the exported logs to diagnose a query that failed or that ran more slowly than you expected. Clean Rooms exports a redacted copy of the Spark logs instead of the raw logs. Analyze the exported logs with the tooling of your choice, such as Spark History Server. For details about what the exported logs contain, see https://docs.aws.amazon.com/clean-rooms/latest/userguide/export-analysis-logs-contents.html. The export runs asynchronously and returns with a status of IN_PROGRESS. Call GetAnalysisLogExport to poll for the final status. To use this operation, you must have the CAN_EXPORT_QUERY_ANALYSIS_LOG ability for your membership. You must also be the query runner or the query payer. Having the ability alone is not sufficient. The query must have reached a terminal state, and it must have reached the execution stage. A query that failed validation or that was canceled before it started produces no Spark logs. Log export isn't supported for queries that use differential privacy, and isn't supported for PySpark jobs. The destination bucket must be in the same Amazon Web Services Reg

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysislogexports.startAnalysisLogExport({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type StartAnalysisLogExportOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysislogexports.StartAnalysisLogExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysislogexports
  .startAnalysisLogExport({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartAnalysisLogExportOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership to export the analysis logs for. Currently accepts a membership ID. |
| <code>body?</code> | <code>[MembershipsAnalysislogexportsRequest](src/models/memberships-analysislogexports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysislogexports.startAnalysisLogExport(request)`

- **OnSuccess**: <code>[StartAnalysisLogExportOutput](src/models/start-analysis-log-export-output.ts)</code>
- **OnError**: throws <code>[Analysislogexports.StartAnalysisLogExportError](src/resources/analysislogexports.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysislogexports.startAnalysisLogExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartAnalysisLogExportOutput, Analysislogexports.StartAnalysisLogExportError&gt;</code>, with `result.value` of type <code>[StartAnalysisLogExportOutput](src/models/start-analysis-log-export-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AnalysisruleApi

> Source: [AnalysisruleApi](src/resources/analysisrule-api.ts)

<details>
<summary><code>createConfiguredTableAnalysisRule(request: AnalysisruleApi.CreateConfiguredTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;CreateConfiguredTableAnalysisRuleOutput, AnalysisruleApi.CreateConfiguredTableAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new analysis rule for a configured table. Currently, only one analysis rule can be created for a given configured table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.createConfiguredTableAnalysisRule({
    configuredTableIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateConfiguredTableAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.CreateConfiguredTableAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .createConfiguredTableAnalysisRule({ configuredTableIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConfiguredTableAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableIdentifier</code> | <code>string</code> | The identifier for the configured table to create the analysis rule for. Currently accepts the configured table ID. |
| <code>body?</code> | <code>[ConfiguredTablesAnalysisRuleRequest](src/models/configured-tables-analysis-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.createConfiguredTableAnalysisRule(request)`

- **OnSuccess**: <code>[CreateConfiguredTableAnalysisRuleOutput](src/models/create-configured-table-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.CreateConfiguredTableAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.createConfiguredTableAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConfiguredTableAnalysisRuleOutput, AnalysisruleApi.CreateConfiguredTableAnalysisRuleError&gt;</code>, with `result.value` of type <code>[CreateConfiguredTableAnalysisRuleOutput](src/models/create-configured-table-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConfiguredTableAssociationAnalysisRule(request: AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;CreateConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new analysis rule for an associated configured table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.createConfiguredTableAssociationAnalysisRule({
    membershipIdentifier: "some example string",
    configuredTableAssociationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateConfiguredTableAssociationAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .createConfiguredTableAssociationAnalysisRule({
    membershipIdentifier: "some example string",
    configuredTableAssociationIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConfiguredTableAssociationAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership that the configured table association belongs to. Currently accepts the membership ID. |
| <code>configuredTableAssociationIdentifier</code> | <code>string</code> | The unique ID for the configured table association. Currently accepts the configured table association ID. |
| <code>body?</code> | <code>[MembershipsConfiguredTableAssociationsAnalysisRuleRequest](src/models/memberships-configured-table-associations-analysis-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.createConfiguredTableAssociationAnalysisRule(request)`

- **OnSuccess**: <code>[CreateConfiguredTableAssociationAnalysisRuleOutput](src/models/create-configured-table-association-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.createConfiguredTableAssociationAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.CreateConfiguredTableAssociationAnalysisRuleError&gt;</code>, with `result.value` of type <code>[CreateConfiguredTableAssociationAnalysisRuleOutput](src/models/create-configured-table-association-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createIntermediateTableAnalysisRule(request: AnalysisruleApi.CreateIntermediateTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;CreateIntermediateTableAnalysisRuleOutput, AnalysisruleApi.CreateIntermediateTableAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an analysis rule for an intermediate table. Only the CUSTOM analysis rule type is supported. Only the intermediate table owner can call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.createIntermediateTableAnalysisRule({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateIntermediateTableAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.CreateIntermediateTableAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .createIntermediateTableAnalysisRule({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIntermediateTableAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table for which to create the analysis rule. |
| <code>body?</code> | <code>[MembershipsIntermediateTablesAnalysisRuleRequest](src/models/memberships-intermediate-tables-analysis-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.createIntermediateTableAnalysisRule(request)`

- **OnSuccess**: <code>[CreateIntermediateTableAnalysisRuleOutput](src/models/create-intermediate-table-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.CreateIntermediateTableAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.createIntermediateTableAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIntermediateTableAnalysisRuleOutput, AnalysisruleApi.CreateIntermediateTableAnalysisRuleError&gt;</code>, with `result.value` of type <code>[CreateIntermediateTableAnalysisRuleOutput](src/models/create-intermediate-table-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfiguredTableAnalysisRule(request: AnalysisruleApi.DeleteConfiguredTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a configured table analysis rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.deleteConfiguredTableAnalysisRule({
    configuredTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .deleteConfiguredTableAnalysisRule({
    configuredTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableIdentifier</code> | <code>string</code> | The unique identifier for the configured table that the analysis rule applies to. Currently accepts the configured table ID. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeVariantUrhsjb](src/models/analysis-rule-type-variant-urhsjb.ts)</code> | The analysis rule type to be deleted. Configured table analysis rules are uniquely identified by their configured table identifier and analysis rule type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.deleteConfiguredTableAnalysisRule(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.deleteConfiguredTableAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AnalysisruleApi.DeleteConfiguredTableAnalysisRuleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfiguredTableAssociationAnalysisRule(request: AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an analysis rule for a configured table association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.deleteConfiguredTableAssociationAnalysisRule({
    membershipIdentifier: "some example string",
    configuredTableAssociationIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .deleteConfiguredTableAssociationAnalysisRule({
    membershipIdentifier: "some example string",
    configuredTableAssociationIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership that the configured table association belongs to. Currently accepts the membership ID. |
| <code>configuredTableAssociationIdentifier</code> | <code>string</code> | The identiﬁer for the conﬁgured table association that's related to the analysis rule that you want to delete. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeVariantUrhsjb](src/models/analysis-rule-type-variant-urhsjb.ts)</code> | The type of the analysis rule that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.deleteConfiguredTableAssociationAnalysisRule(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.deleteConfiguredTableAssociationAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AnalysisruleApi.DeleteConfiguredTableAssociationAnalysisRuleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIntermediateTableAnalysisRule(request: AnalysisruleApi.DeleteIntermediateTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an analysis rule from an intermediate table. After the analysis rule is deleted, the intermediate table becomes unqueryable until a new analysis rule is attached. Only the intermediate table owner can call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.deleteIntermediateTableAnalysisRule({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeWithoutAggregation.Custom,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .deleteIntermediateTableAnalysisRule({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeWithoutAggregation.Custom,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table from which to delete the analysis rule. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeWithoutAggregation](src/models/analysis-rule-type-without-aggregation.ts)</code> | The type of analysis rule to delete. Currently, only CUSTOM is supported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.deleteIntermediateTableAnalysisRule(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.deleteIntermediateTableAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AnalysisruleApi.DeleteIntermediateTableAnalysisRuleError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConfiguredTableAnalysisRule(request: AnalysisruleApi.GetConfiguredTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;GetConfiguredTableAnalysisRuleOutput, AnalysisruleApi.GetConfiguredTableAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a configured table analysis rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.getConfiguredTableAnalysisRule({
    configuredTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  });
  // TODO: Handle 'response' of type GetConfiguredTableAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.GetConfiguredTableAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .getConfiguredTableAnalysisRule({
    configuredTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConfiguredTableAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableIdentifier</code> | <code>string</code> | The unique identifier for the configured table to retrieve. Currently accepts the configured table ID. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeVariantUrhsjb](src/models/analysis-rule-type-variant-urhsjb.ts)</code> | The analysis rule to be retrieved. Configured table analysis rules are uniquely identified by their configured table identifier and analysis rule type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.getConfiguredTableAnalysisRule(request)`

- **OnSuccess**: <code>[GetConfiguredTableAnalysisRuleOutput](src/models/get-configured-table-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.GetConfiguredTableAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.getConfiguredTableAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConfiguredTableAnalysisRuleOutput, AnalysisruleApi.GetConfiguredTableAnalysisRuleError&gt;</code>, with `result.value` of type <code>[GetConfiguredTableAnalysisRuleOutput](src/models/get-configured-table-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConfiguredTableAssociationAnalysisRule(request: AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;GetConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the analysis rule for a configured table association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.getConfiguredTableAssociationAnalysisRule({
    membershipIdentifier: "some example string",
    configuredTableAssociationIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  });
  // TODO: Handle 'response' of type GetConfiguredTableAssociationAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .getConfiguredTableAssociationAnalysisRule({
    membershipIdentifier: "some example string",
    configuredTableAssociationIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConfiguredTableAssociationAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership that the configured table association belongs to. Currently accepts the membership ID. |
| <code>configuredTableAssociationIdentifier</code> | <code>string</code> | The identiﬁer for the conﬁgured table association that's related to the analysis rule. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeVariantUrhsjb](src/models/analysis-rule-type-variant-urhsjb.ts)</code> | The type of analysis rule that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.getConfiguredTableAssociationAnalysisRule(request)`

- **OnSuccess**: <code>[GetConfiguredTableAssociationAnalysisRuleOutput](src/models/get-configured-table-association-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.getConfiguredTableAssociationAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.GetConfiguredTableAssociationAnalysisRuleError&gt;</code>, with `result.value` of type <code>[GetConfiguredTableAssociationAnalysisRuleOutput](src/models/get-configured-table-association-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntermediateTableAnalysisRule(request: AnalysisruleApi.GetIntermediateTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;GetIntermediateTableAnalysisRuleOutput, AnalysisruleApi.GetIntermediateTableAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the analysis rule for an intermediate table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.getIntermediateTableAnalysisRule({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeWithoutAggregation.Custom,
  });
  // TODO: Handle 'response' of type GetIntermediateTableAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.GetIntermediateTableAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .getIntermediateTableAnalysisRule({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeWithoutAggregation.Custom,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIntermediateTableAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table for which to retrieve the analysis rule. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeWithoutAggregation](src/models/analysis-rule-type-without-aggregation.ts)</code> | The type of analysis rule to retrieve. Currently, only CUSTOM is supported. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.getIntermediateTableAnalysisRule(request)`

- **OnSuccess**: <code>[GetIntermediateTableAnalysisRuleOutput](src/models/get-intermediate-table-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.GetIntermediateTableAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.getIntermediateTableAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIntermediateTableAnalysisRuleOutput, AnalysisruleApi.GetIntermediateTableAnalysisRuleError&gt;</code>, with `result.value` of type <code>[GetIntermediateTableAnalysisRuleOutput](src/models/get-intermediate-table-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSchemaAnalysisRule(request: AnalysisruleApi.GetSchemaAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;GetSchemaAnalysisRuleOutput, AnalysisruleApi.GetSchemaAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a schema analysis rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.getSchemaAnalysisRule({
    collaborationIdentifier: "some example string",
    name: "some example string",
    type: TypeGetSchemaAnalysisRule.Aggregation,
  });
  // TODO: Handle 'response' of type GetSchemaAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.GetSchemaAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .getSchemaAnalysisRule({
    collaborationIdentifier: "some example string",
    name: "some example string",
    type: TypeGetSchemaAnalysisRule.Aggregation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSchemaAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the schema belongs to. Currently accepts a collaboration ID. |
| <code>name</code> | <code>string</code> | The name of the schema to retrieve the analysis rule for. |
| <code>type</code> | <code>[TypeGetSchemaAnalysisRule](src/models/type-get-schema-analysis-rule.ts)</code> | The type of the schema analysis rule to retrieve. Schema analysis rules are uniquely identified by a combination of the collaboration, the schema name, and their type. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.getSchemaAnalysisRule(request)`

- **OnSuccess**: <code>[GetSchemaAnalysisRuleOutput](src/models/get-schema-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.GetSchemaAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.getSchemaAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSchemaAnalysisRuleOutput, AnalysisruleApi.GetSchemaAnalysisRuleError&gt;</code>, with `result.value` of type <code>[GetSchemaAnalysisRuleOutput](src/models/get-schema-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConfiguredTableAnalysisRule(request: AnalysisruleApi.UpdateConfiguredTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;UpdateConfiguredTableAnalysisRuleOutput, AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a configured table analysis rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.updateConfiguredTableAnalysisRule({
    configuredTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  });
  // TODO: Handle 'response' of type UpdateConfiguredTableAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .updateConfiguredTableAnalysisRule({
    configuredTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConfiguredTableAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableIdentifier</code> | <code>string</code> | The unique identifier for the configured table that the analysis rule applies to. Currently accepts the configured table ID. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeVariantUrhsjb](src/models/analysis-rule-type-variant-urhsjb.ts)</code> | The analysis rule type to be updated. Configured table analysis rules are uniquely identified by their configured table identifier and analysis rule type. |
| <code>body?</code> | <code>[ConfiguredTablesAnalysisRuleRequestUpdateConfiguredTableAnalysisRule](src/models/configured-tables-analysis-rule-request-update-configured-table-analysis-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.updateConfiguredTableAnalysisRule(request)`

- **OnSuccess**: <code>[UpdateConfiguredTableAnalysisRuleOutput](src/models/update-configured-table-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.updateConfiguredTableAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConfiguredTableAnalysisRuleOutput, AnalysisruleApi.UpdateConfiguredTableAnalysisRuleError&gt;</code>, with `result.value` of type <code>[UpdateConfiguredTableAnalysisRuleOutput](src/models/update-configured-table-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConfiguredTableAssociationAnalysisRule(request: AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;UpdateConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the analysis rule for a configured table association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.updateConfiguredTableAssociationAnalysisRule({
    membershipIdentifier: "some example string",
    configuredTableAssociationIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  });
  // TODO: Handle 'response' of type UpdateConfiguredTableAssociationAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .updateConfiguredTableAssociationAnalysisRule({
    membershipIdentifier: "some example string",
    configuredTableAssociationIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeVariantUrhsjb.Aggregation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConfiguredTableAssociationAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership that the configured table association belongs to. Currently accepts the membership ID. |
| <code>configuredTableAssociationIdentifier</code> | <code>string</code> | The identifier for the configured table association to update. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeVariantUrhsjb](src/models/analysis-rule-type-variant-urhsjb.ts)</code> | The analysis rule type that you want to update. |
| <code>body?</code> | <code>[MembershipsConfiguredTableAssociationsAnalysisRuleAnalysisRuleTypeRequest](src/models/memberships-configured-table-associations-analysis-rule-analysis-rule-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.updateConfiguredTableAssociationAnalysisRule(request)`

- **OnSuccess**: <code>[UpdateConfiguredTableAssociationAnalysisRuleOutput](src/models/update-configured-table-association-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.updateConfiguredTableAssociationAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConfiguredTableAssociationAnalysisRuleOutput, AnalysisruleApi.UpdateConfiguredTableAssociationAnalysisRuleError&gt;</code>, with `result.value` of type <code>[UpdateConfiguredTableAssociationAnalysisRuleOutput](src/models/update-configured-table-association-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIntermediateTableAnalysisRule(request: AnalysisruleApi.UpdateIntermediateTableAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;UpdateIntermediateTableAnalysisRuleOutput, AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the analysis rule policy for an intermediate table. Only the intermediate table owner can call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysisruleApi.updateIntermediateTableAnalysisRule({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeWithoutAggregation.Custom,
  });
  // TODO: Handle 'response' of type UpdateIntermediateTableAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysisruleApi
  .updateIntermediateTableAnalysisRule({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
    analysisRuleType: AnalysisRuleTypeWithoutAggregation.Custom,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIntermediateTableAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table for which to update the analysis rule. |
| <code>analysisRuleType</code> | <code>[AnalysisRuleTypeWithoutAggregation](src/models/analysis-rule-type-without-aggregation.ts)</code> | The type of analysis rule to update. Currently, only CUSTOM is supported. |
| <code>body?</code> | <code>[MembershipsIntermediateTablesAnalysisRuleAnalysisRuleTypeRequest](src/models/memberships-intermediate-tables-analysis-rule-analysis-rule-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysisruleApi.updateIntermediateTableAnalysisRule(request)`

- **OnSuccess**: <code>[UpdateIntermediateTableAnalysisRuleOutput](src/models/update-intermediate-table-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError](src/resources/analysisrule-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysisruleApi.updateIntermediateTableAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIntermediateTableAnalysisRuleOutput, AnalysisruleApi.UpdateIntermediateTableAnalysisRuleError&gt;</code>, with `result.value` of type <code>[UpdateIntermediateTableAnalysisRuleOutput](src/models/update-intermediate-table-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Analysistemplates

> Source: [Analysistemplates](src/resources/analysistemplates.ts)

<details>
<summary><code>createAnalysisTemplate(request: Analysistemplates.CreateAnalysisTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreateAnalysisTemplateOutput, Analysistemplates.CreateAnalysisTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new analysis template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysistemplates.createAnalysisTemplate({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateAnalysisTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysistemplates.CreateAnalysisTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysistemplates
  .createAnalysisTemplate({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAnalysisTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership resource. |
| <code>body?</code> | <code>[MembershipsAnalysistemplatesRequest](src/models/memberships-analysistemplates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysistemplates.createAnalysisTemplate(request)`

- **OnSuccess**: <code>[CreateAnalysisTemplateOutput](src/models/create-analysis-template-output.ts)</code>
- **OnError**: throws <code>[Analysistemplates.CreateAnalysisTemplateError](src/resources/analysistemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysistemplates.createAnalysisTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAnalysisTemplateOutput, Analysistemplates.CreateAnalysisTemplateError&gt;</code>, with `result.value` of type <code>[CreateAnalysisTemplateOutput](src/models/create-analysis-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnalysisTemplate(request: Analysistemplates.DeleteAnalysisTemplateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Analysistemplates.DeleteAnalysisTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an analysis template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysistemplates.deleteAnalysisTemplate({
    membershipIdentifier: "some example string",
    analysisTemplateIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Analysistemplates.DeleteAnalysisTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysistemplates
  .deleteAnalysisTemplate({
    membershipIdentifier: "some example string",
    analysisTemplateIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership resource. |
| <code>analysisTemplateIdentifier</code> | <code>string</code> | The identifier for the analysis template resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysistemplates.deleteAnalysisTemplate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Analysistemplates.DeleteAnalysisTemplateError](src/resources/analysistemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysistemplates.deleteAnalysisTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Analysistemplates.DeleteAnalysisTemplateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnalysisTemplate(request: Analysistemplates.GetAnalysisTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetAnalysisTemplateOutput, Analysistemplates.GetAnalysisTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an analysis template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysistemplates.getAnalysisTemplate({
    membershipIdentifier: "some example string",
    analysisTemplateIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetAnalysisTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysistemplates.GetAnalysisTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysistemplates
  .getAnalysisTemplate({
    membershipIdentifier: "some example string",
    analysisTemplateIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAnalysisTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership resource. |
| <code>analysisTemplateIdentifier</code> | <code>string</code> | The identifier for the analysis template resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysistemplates.getAnalysisTemplate(request)`

- **OnSuccess**: <code>[GetAnalysisTemplateOutput](src/models/get-analysis-template-output.ts)</code>
- **OnError**: throws <code>[Analysistemplates.GetAnalysisTemplateError](src/resources/analysistemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysistemplates.getAnalysisTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAnalysisTemplateOutput, Analysistemplates.GetAnalysisTemplateError&gt;</code>, with `result.value` of type <code>[GetAnalysisTemplateOutput](src/models/get-analysis-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCollaborationAnalysisTemplate(request: Analysistemplates.GetCollaborationAnalysisTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetCollaborationAnalysisTemplateOutput, Analysistemplates.GetCollaborationAnalysisTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an analysis template within a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysistemplates.getCollaborationAnalysisTemplate({
    collaborationIdentifier: "some example string",
    analysisTemplateArn: "some example string",
  });
  // TODO: Handle 'response' of type GetCollaborationAnalysisTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysistemplates.GetCollaborationAnalysisTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysistemplates
  .getCollaborationAnalysisTemplate({
    collaborationIdentifier: "some example string",
    analysisTemplateArn: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCollaborationAnalysisTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the analysis templates belong to. Currently accepts collaboration ID. |
| <code>analysisTemplateArn</code> | <code>string</code> | The Amazon Resource Name (ARN) associated with the analysis template within a collaboration. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysistemplates.getCollaborationAnalysisTemplate(request)`

- **OnSuccess**: <code>[GetCollaborationAnalysisTemplateOutput](src/models/get-collaboration-analysis-template-output.ts)</code>
- **OnError**: throws <code>[Analysistemplates.GetCollaborationAnalysisTemplateError](src/resources/analysistemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysistemplates.getCollaborationAnalysisTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCollaborationAnalysisTemplateOutput, Analysistemplates.GetCollaborationAnalysisTemplateError&gt;</code>, with `result.value` of type <code>[GetCollaborationAnalysisTemplateOutput](src/models/get-collaboration-analysis-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAnalysisTemplates(request: Analysistemplates.ListAnalysisTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListAnalysisTemplatesOutput, Analysistemplates.ListAnalysisTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists analysis templates that the caller owns.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysistemplates.listAnalysisTemplates({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListAnalysisTemplatesOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysistemplates.ListAnalysisTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysistemplates
  .listAnalysisTemplates({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAnalysisTemplatesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership resource. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysistemplates.listAnalysisTemplates(request)`

- **OnSuccess**: <code>[ListAnalysisTemplatesOutput](src/models/list-analysis-templates-output.ts)</code>
- **OnError**: throws <code>[Analysistemplates.ListAnalysisTemplatesError](src/resources/analysistemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysistemplates.listAnalysisTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAnalysisTemplatesOutput, Analysistemplates.ListAnalysisTemplatesError&gt;</code>, with `result.value` of type <code>[ListAnalysisTemplatesOutput](src/models/list-analysis-templates-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollaborationAnalysisTemplates(request: Analysistemplates.ListCollaborationAnalysisTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListCollaborationAnalysisTemplatesOutput, Analysistemplates.ListCollaborationAnalysisTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists analysis templates within a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysistemplates.listCollaborationAnalysisTemplates({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListCollaborationAnalysisTemplatesOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysistemplates.ListCollaborationAnalysisTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysistemplates
  .listCollaborationAnalysisTemplates({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCollaborationAnalysisTemplatesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the analysis templates belong to. Currently accepts collaboration ID. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysistemplates.listCollaborationAnalysisTemplates(request)`

- **OnSuccess**: <code>[ListCollaborationAnalysisTemplatesOutput](src/models/list-collaboration-analysis-templates-output.ts)</code>
- **OnError**: throws <code>[Analysistemplates.ListCollaborationAnalysisTemplatesError](src/resources/analysistemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysistemplates.listCollaborationAnalysisTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCollaborationAnalysisTemplatesOutput, Analysistemplates.ListCollaborationAnalysisTemplatesError&gt;</code>, with `result.value` of type <code>[ListCollaborationAnalysisTemplatesOutput](src/models/list-collaboration-analysis-templates-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnalysisTemplate(request: Analysistemplates.UpdateAnalysisTemplateRequest, options?: RequestOptions): ApiPromise&lt;UpdateAnalysisTemplateOutput, Analysistemplates.UpdateAnalysisTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the analysis template metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.analysistemplates.updateAnalysisTemplate({
    membershipIdentifier: "some example string",
    analysisTemplateIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAnalysisTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Analysistemplates.UpdateAnalysisTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.analysistemplates
  .updateAnalysisTemplate({
    membershipIdentifier: "some example string",
    analysisTemplateIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAnalysisTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership resource. |
| <code>analysisTemplateIdentifier</code> | <code>string</code> | The identifier for the analysis template resource. |
| <code>body?</code> | <code>[MembershipsAnalysistemplatesRequestUpdateAnalysisTemplate](src/models/memberships-analysistemplates-request-update-analysis-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.analysistemplates.updateAnalysisTemplate(request)`

- **OnSuccess**: <code>[UpdateAnalysisTemplateOutput](src/models/update-analysis-template-output.ts)</code>
- **OnError**: throws <code>[Analysistemplates.UpdateAnalysisTemplateError](src/resources/analysistemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.analysistemplates.updateAnalysisTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAnalysisTemplateOutput, Analysistemplates.UpdateAnalysisTemplateError&gt;</code>, with `result.value` of type <code>[UpdateAnalysisTemplateOutput](src/models/update-analysis-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Changerequests

> Source: [Changerequests](src/resources/changerequests.ts)

<details>
<summary><code>createCollaborationChangeRequest(request: Changerequests.CreateCollaborationChangeRequestRequest, options?: RequestOptions): ApiPromise&lt;CreateCollaborationChangeRequestOutput, Changerequests.CreateCollaborationChangeRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new change request to modify an existing collaboration. This enables post-creation modifications to collaborations through a structured API-driven approach.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.changerequests.createCollaborationChangeRequest({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateCollaborationChangeRequestOutput
} catch (err) {
  // TODO: Handle 'err' of type Changerequests.CreateCollaborationChangeRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changerequests
  .createCollaborationChangeRequest({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCollaborationChangeRequestOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The identifier of the collaboration that the change request is made against. |
| <code>body?</code> | <code>[CollaborationsChangeRequestsRequest](src/models/collaborations-change-requests-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changerequests.createCollaborationChangeRequest(request)`

- **OnSuccess**: <code>[CreateCollaborationChangeRequestOutput](src/models/create-collaboration-change-request-output.ts)</code>
- **OnError**: throws <code>[Changerequests.CreateCollaborationChangeRequestError](src/resources/changerequests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.changerequests.createCollaborationChangeRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCollaborationChangeRequestOutput, Changerequests.CreateCollaborationChangeRequestError&gt;</code>, with `result.value` of type <code>[CreateCollaborationChangeRequestOutput](src/models/create-collaboration-change-request-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCollaborationChangeRequest(request: Changerequests.GetCollaborationChangeRequestRequest, options?: RequestOptions): ApiPromise&lt;GetCollaborationChangeRequestOutput, Changerequests.GetCollaborationChangeRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about a specific collaboration change request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.changerequests.getCollaborationChangeRequest({
    collaborationIdentifier: "some example string",
    changeRequestIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetCollaborationChangeRequestOutput
} catch (err) {
  // TODO: Handle 'err' of type Changerequests.GetCollaborationChangeRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changerequests
  .getCollaborationChangeRequest({
    collaborationIdentifier: "some example string",
    changeRequestIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCollaborationChangeRequestOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The identifier of the collaboration that the change request is made against. |
| <code>changeRequestIdentifier</code> | <code>string</code> | A unique identifier for the change request to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changerequests.getCollaborationChangeRequest(request)`

- **OnSuccess**: <code>[GetCollaborationChangeRequestOutput](src/models/get-collaboration-change-request-output.ts)</code>
- **OnError**: throws <code>[Changerequests.GetCollaborationChangeRequestError](src/resources/changerequests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.changerequests.getCollaborationChangeRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCollaborationChangeRequestOutput, Changerequests.GetCollaborationChangeRequestError&gt;</code>, with `result.value` of type <code>[GetCollaborationChangeRequestOutput](src/models/get-collaboration-change-request-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollaborationChangeRequests(request: Changerequests.ListCollaborationChangeRequestsRequest, options?: RequestOptions): ApiPromise&lt;ListCollaborationChangeRequestsOutput, Changerequests.ListCollaborationChangeRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all change requests for a collaboration with pagination support. Returns change requests sorted by creation time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.changerequests.listCollaborationChangeRequests({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListCollaborationChangeRequestsOutput
} catch (err) {
  // TODO: Handle 'err' of type Changerequests.ListCollaborationChangeRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changerequests
  .listCollaborationChangeRequests({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCollaborationChangeRequestsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The identifier of the collaboration that the change request is made against. |
| <code>status?</code> | <code>[StatusListCollaborationChangeRequests](src/models/status-list-collaboration-change-requests.ts)</code> | A filter to only return change requests with the specified status. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changerequests.listCollaborationChangeRequests(request)`

- **OnSuccess**: <code>[ListCollaborationChangeRequestsOutput](src/models/list-collaboration-change-requests-output.ts)</code>
- **OnError**: throws <code>[Changerequests.ListCollaborationChangeRequestsError](src/resources/changerequests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.changerequests.listCollaborationChangeRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCollaborationChangeRequestsOutput, Changerequests.ListCollaborationChangeRequestsError&gt;</code>, with `result.value` of type <code>[ListCollaborationChangeRequestsOutput](src/models/list-collaboration-change-requests-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCollaborationChangeRequest(request: Changerequests.UpdateCollaborationChangeRequestRequest, options?: RequestOptions): ApiPromise&lt;UpdateCollaborationChangeRequestOutput, Changerequests.UpdateCollaborationChangeRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing collaboration change request. This operation allows approval actions for pending change requests in collaborations (APPROVE, DENY, CANCEL, COMMIT). For change requests without automatic approval, a member in the collaboration can manually APPROVE or DENY a change request. The collaboration owner can manually CANCEL or COMMIT a change request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.changerequests.updateCollaborationChangeRequest({
    collaborationIdentifier: "some example string",
    changeRequestIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateCollaborationChangeRequestOutput
} catch (err) {
  // TODO: Handle 'err' of type Changerequests.UpdateCollaborationChangeRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changerequests
  .updateCollaborationChangeRequest({
    collaborationIdentifier: "some example string",
    changeRequestIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCollaborationChangeRequestOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The unique identifier of the collaboration that contains the change request to be updated. |
| <code>changeRequestIdentifier</code> | <code>string</code> | The unique identifier of the specific change request to be updated within the collaboration. |
| <code>body?</code> | <code>[CollaborationsChangeRequestsRequestUpdateCollaborationChangeRequest](src/models/collaborations-change-requests-request-update-collaboration-change-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changerequests.updateCollaborationChangeRequest(request)`

- **OnSuccess**: <code>[UpdateCollaborationChangeRequestOutput](src/models/update-collaboration-change-request-output.ts)</code>
- **OnError**: throws <code>[Changerequests.UpdateCollaborationChangeRequestError](src/resources/changerequests.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.changerequests.updateCollaborationChangeRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCollaborationChangeRequestOutput, Changerequests.UpdateCollaborationChangeRequestError&gt;</code>, with `result.value` of type <code>[UpdateCollaborationChangeRequestOutput](src/models/update-collaboration-change-request-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Collaborations

> Source: [Collaborations](src/resources/collaborations.ts)

<details>
<summary><code>createCollaboration(request?: Collaborations.CreateCollaborationRequest, options?: RequestOptions): ApiPromise&lt;CreateCollaborationOutput, Collaborations.CreateCollaborationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.collaborations.createCollaboration();
  // TODO: Handle 'response' of type CreateCollaborationOutput
} catch (err) {
  // TODO: Handle 'err' of type Collaborations.CreateCollaborationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collaborations.createCollaboration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCollaborationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CollaborationsRequest](src/models/collaborations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collaborations.createCollaboration(request)`

- **OnSuccess**: <code>[CreateCollaborationOutput](src/models/create-collaboration-output.ts)</code>
- **OnError**: throws <code>[Collaborations.CreateCollaborationError](src/resources/collaborations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collaborations.createCollaboration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCollaborationOutput, Collaborations.CreateCollaborationError&gt;</code>, with `result.value` of type <code>[CreateCollaborationOutput](src/models/create-collaboration-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCollaboration(request: Collaborations.DeleteCollaborationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Collaborations.DeleteCollaborationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a collaboration. It can only be called by the collaboration owner.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.collaborations.deleteCollaboration({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Collaborations.DeleteCollaborationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collaborations
  .deleteCollaboration({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The identifier for the collaboration. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collaborations.deleteCollaboration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Collaborations.DeleteCollaborationError](src/resources/collaborations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collaborations.deleteCollaboration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Collaborations.DeleteCollaborationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCollaboration(request: Collaborations.GetCollaborationRequest, options?: RequestOptions): ApiPromise&lt;GetCollaborationOutput, Collaborations.GetCollaborationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns metadata about a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.collaborations.getCollaboration({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetCollaborationOutput
} catch (err) {
  // TODO: Handle 'err' of type Collaborations.GetCollaborationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collaborations
  .getCollaboration({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCollaborationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The identifier for the collaboration. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collaborations.getCollaboration(request)`

- **OnSuccess**: <code>[GetCollaborationOutput](src/models/get-collaboration-output.ts)</code>
- **OnError**: throws <code>[Collaborations.GetCollaborationError](src/resources/collaborations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collaborations.getCollaboration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCollaborationOutput, Collaborations.GetCollaborationError&gt;</code>, with `result.value` of type <code>[GetCollaborationOutput](src/models/get-collaboration-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollaborations(request?: Collaborations.ListCollaborationsRequest, options?: RequestOptions): ApiPromise&lt;ListCollaborationsOutput, Collaborations.ListCollaborationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists collaborations the caller owns, is active in, or has been invited to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.collaborations.listCollaborations();
  // TODO: Handle 'response' of type ListCollaborationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Collaborations.ListCollaborationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collaborations.listCollaborations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCollaborationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |
| <code>memberStatus?</code> | <code>string</code> | The caller's status in a collaboration. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collaborations.listCollaborations(request)`

- **OnSuccess**: <code>[ListCollaborationsOutput](src/models/list-collaborations-output.ts)</code>
- **OnError**: throws <code>[Collaborations.ListCollaborationsError](src/resources/collaborations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collaborations.listCollaborations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCollaborationsOutput, Collaborations.ListCollaborationsError&gt;</code>, with `result.value` of type <code>[ListCollaborationsOutput](src/models/list-collaborations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCollaboration(request: Collaborations.UpdateCollaborationRequest, options?: RequestOptions): ApiPromise&lt;UpdateCollaborationOutput, Collaborations.UpdateCollaborationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates collaboration metadata and can only be called by the collaboration owner.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.collaborations.updateCollaboration({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateCollaborationOutput
} catch (err) {
  // TODO: Handle 'err' of type Collaborations.UpdateCollaborationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.collaborations
  .updateCollaboration({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCollaborationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The identifier for the collaboration. |
| <code>body?</code> | <code>[CollaborationsRequestUpdateCollaboration](src/models/collaborations-request-update-collaboration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.collaborations.updateCollaboration(request)`

- **OnSuccess**: <code>[UpdateCollaborationOutput](src/models/update-collaboration-output.ts)</code>
- **OnError**: throws <code>[Collaborations.UpdateCollaborationError](src/resources/collaborations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.collaborations.updateCollaboration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCollaborationOutput, Collaborations.UpdateCollaborationError&gt;</code>, with `result.value` of type <code>[UpdateCollaborationOutput](src/models/update-collaboration-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ConfiguredTables

> Source: [ConfiguredTables](src/resources/configured-tables.ts)

<details>
<summary><code>createConfiguredTable(request?: ConfiguredTables.CreateConfiguredTableRequest, options?: RequestOptions): ApiPromise&lt;CreateConfiguredTableOutput, ConfiguredTables.CreateConfiguredTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new configured table resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredTables.createConfiguredTable();
  // TODO: Handle 'response' of type CreateConfiguredTableOutput
} catch (err) {
  // TODO: Handle 'err' of type ConfiguredTables.CreateConfiguredTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredTables.createConfiguredTable().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConfiguredTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConfiguredTablesRequest](src/models/configured-tables-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredTables.createConfiguredTable(request)`

- **OnSuccess**: <code>[CreateConfiguredTableOutput](src/models/create-configured-table-output.ts)</code>
- **OnError**: throws <code>[ConfiguredTables.CreateConfiguredTableError](src/resources/configured-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredTables.createConfiguredTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConfiguredTableOutput, ConfiguredTables.CreateConfiguredTableError&gt;</code>, with `result.value` of type <code>[CreateConfiguredTableOutput](src/models/create-configured-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfiguredTable(request: ConfiguredTables.DeleteConfiguredTableRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ConfiguredTables.DeleteConfiguredTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a configured table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredTables.deleteConfiguredTable({
    configuredTableIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ConfiguredTables.DeleteConfiguredTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredTables
  .deleteConfiguredTable({ configuredTableIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableIdentifier</code> | <code>string</code> | The unique ID for the configured table to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredTables.deleteConfiguredTable(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ConfiguredTables.DeleteConfiguredTableError](src/resources/configured-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredTables.deleteConfiguredTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ConfiguredTables.DeleteConfiguredTableError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConfiguredTable(request: ConfiguredTables.GetConfiguredTableRequest, options?: RequestOptions): ApiPromise&lt;GetConfiguredTableOutput, ConfiguredTables.GetConfiguredTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a configured table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredTables.getConfiguredTable({
    configuredTableIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetConfiguredTableOutput
} catch (err) {
  // TODO: Handle 'err' of type ConfiguredTables.GetConfiguredTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredTables
  .getConfiguredTable({ configuredTableIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConfiguredTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableIdentifier</code> | <code>string</code> | The unique ID for the configured table to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredTables.getConfiguredTable(request)`

- **OnSuccess**: <code>[GetConfiguredTableOutput](src/models/get-configured-table-output.ts)</code>
- **OnError**: throws <code>[ConfiguredTables.GetConfiguredTableError](src/resources/configured-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredTables.getConfiguredTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConfiguredTableOutput, ConfiguredTables.GetConfiguredTableError&gt;</code>, with `result.value` of type <code>[GetConfiguredTableOutput](src/models/get-configured-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConfiguredTables(request?: ConfiguredTables.ListConfiguredTablesRequest, options?: RequestOptions): ApiPromise&lt;ListConfiguredTablesOutput, ConfiguredTables.ListConfiguredTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists configured tables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredTables.listConfiguredTables();
  // TODO: Handle 'response' of type ListConfiguredTablesOutput
} catch (err) {
  // TODO: Handle 'err' of type ConfiguredTables.ListConfiguredTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredTables.listConfiguredTables().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConfiguredTablesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredTables.listConfiguredTables(request)`

- **OnSuccess**: <code>[ListConfiguredTablesOutput](src/models/list-configured-tables-output.ts)</code>
- **OnError**: throws <code>[ConfiguredTables.ListConfiguredTablesError](src/resources/configured-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredTables.listConfiguredTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConfiguredTablesOutput, ConfiguredTables.ListConfiguredTablesError&gt;</code>, with `result.value` of type <code>[ListConfiguredTablesOutput](src/models/list-configured-tables-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConfiguredTable(request: ConfiguredTables.UpdateConfiguredTableRequest, options?: RequestOptions): ApiPromise&lt;UpdateConfiguredTableOutput, ConfiguredTables.UpdateConfiguredTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a configured table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredTables.updateConfiguredTable({
    configuredTableIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateConfiguredTableOutput
} catch (err) {
  // TODO: Handle 'err' of type ConfiguredTables.UpdateConfiguredTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredTables
  .updateConfiguredTable({ configuredTableIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConfiguredTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableIdentifier</code> | <code>string</code> | The identifier for the configured table to update. Currently accepts the configured table ID. |
| <code>body?</code> | <code>[ConfiguredTablesRequestUpdateConfiguredTable](src/models/configured-tables-request-update-configured-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredTables.updateConfiguredTable(request)`

- **OnSuccess**: <code>[UpdateConfiguredTableOutput](src/models/update-configured-table-output.ts)</code>
- **OnError**: throws <code>[ConfiguredTables.UpdateConfiguredTableError](src/resources/configured-tables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredTables.updateConfiguredTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConfiguredTableOutput, ConfiguredTables.UpdateConfiguredTableError&gt;</code>, with `result.value` of type <code>[UpdateConfiguredTableOutput](src/models/update-configured-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Configuredaudiencemodelassociations

> Source: [Configuredaudiencemodelassociations](src/resources/configuredaudiencemodelassociations.ts)

<details>
<summary><code>createConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise&lt;CreateConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details necessary to create a configured audience model association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredaudiencemodelassociations.createConfiguredAudienceModelAssociation({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateConfiguredAudienceModelAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredaudiencemodelassociations
  .createConfiguredAudienceModelAssociation({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConfiguredAudienceModelAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. The configured audience model is associated to the collaboration that this membership belongs to. Accepts a membership ID. |
| <code>body?</code> | <code>[MembershipsConfiguredaudiencemodelassociationsRequest](src/models/memberships-configuredaudiencemodelassociations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredaudiencemodelassociations.createConfiguredAudienceModelAssociation(request)`

- **OnSuccess**: <code>[CreateConfiguredAudienceModelAssociationOutput](src/models/create-configured-audience-model-association-output.ts)</code>
- **OnError**: throws <code>[Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError](src/resources/configuredaudiencemodelassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredaudiencemodelassociations.createConfiguredAudienceModelAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.CreateConfiguredAudienceModelAssociationError&gt;</code>, with `result.value` of type <code>[CreateConfiguredAudienceModelAssociationOutput](src/models/create-configured-audience-model-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the information necessary to delete a configured audience model association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredaudiencemodelassociations.deleteConfiguredAudienceModelAssociation({
    configuredAudienceModelAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredaudiencemodelassociations
  .deleteConfiguredAudienceModelAssociation({
    configuredAudienceModelAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredAudienceModelAssociationIdentifier</code> | <code>string</code> | A unique identifier of the configured audience model association that you want to delete. |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier of the membership that contains the audience model association that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredaudiencemodelassociations.deleteConfiguredAudienceModelAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError](src/resources/configuredaudiencemodelassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredaudiencemodelassociations.deleteConfiguredAudienceModelAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Configuredaudiencemodelassociations.DeleteConfiguredAudienceModelAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCollaborationConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetCollaborationConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a configured audience model association within a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.configuredaudiencemodelassociations.getCollaborationConfiguredAudienceModelAssociation({
      collaborationIdentifier: "some example string",
      configuredAudienceModelAssociationIdentifier: "some example string",
    });
  // TODO: Handle 'response' of type GetCollaborationConfiguredAudienceModelAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredaudiencemodelassociations
  .getCollaborationConfiguredAudienceModelAssociation({
    collaborationIdentifier: "some example string",
    configuredAudienceModelAssociationIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCollaborationConfiguredAudienceModelAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the configured audience model association belongs to. Accepts a collaboration ID. |
| <code>configuredAudienceModelAssociationIdentifier</code> | <code>string</code> | A unique identifier for the configured audience model association that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredaudiencemodelassociations.getCollaborationConfiguredAudienceModelAssociation(request)`

- **OnSuccess**: <code>[GetCollaborationConfiguredAudienceModelAssociationOutput](src/models/get-collaboration-configured-audience-model-association-output.ts)</code>
- **OnError**: throws <code>[Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError](src/resources/configuredaudiencemodelassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredaudiencemodelassociations.getCollaborationConfiguredAudienceModelAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCollaborationConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.GetCollaborationConfiguredAudienceModelAssociationError&gt;</code>, with `result.value` of type <code>[GetCollaborationConfiguredAudienceModelAssociationOutput](src/models/get-collaboration-configured-audience-model-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a configured audience model association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredaudiencemodelassociations.getConfiguredAudienceModelAssociation({
    configuredAudienceModelAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetConfiguredAudienceModelAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredaudiencemodelassociations
  .getConfiguredAudienceModelAssociation({
    configuredAudienceModelAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConfiguredAudienceModelAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredAudienceModelAssociationIdentifier</code> | <code>string</code> | A unique identifier for the configured audience model association that you want to retrieve. |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership that contains the configured audience model association that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredaudiencemodelassociations.getConfiguredAudienceModelAssociation(request)`

- **OnSuccess**: <code>[GetConfiguredAudienceModelAssociationOutput](src/models/get-configured-audience-model-association-output.ts)</code>
- **OnError**: throws <code>[Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError](src/resources/configuredaudiencemodelassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredaudiencemodelassociations.getConfiguredAudienceModelAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.GetConfiguredAudienceModelAssociationError&gt;</code>, with `result.value` of type <code>[GetConfiguredAudienceModelAssociationOutput](src/models/get-configured-audience-model-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollaborationConfiguredAudienceModelAssociations(request: Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListCollaborationConfiguredAudienceModelAssociationsOutput, Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists configured audience model associations within a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response =
    await client.configuredaudiencemodelassociations.listCollaborationConfiguredAudienceModelAssociations({
      collaborationIdentifier: "some example string",
    });
  // TODO: Handle 'response' of type ListCollaborationConfiguredAudienceModelAssociationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredaudiencemodelassociations
  .listCollaborationConfiguredAudienceModelAssociations({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCollaborationConfiguredAudienceModelAssociationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the configured audience model association belongs to. Accepts a collaboration ID. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredaudiencemodelassociations.listCollaborationConfiguredAudienceModelAssociations(request)`

- **OnSuccess**: <code>[ListCollaborationConfiguredAudienceModelAssociationsOutput](src/models/list-collaboration-configured-audience-model-associations-output.ts)</code>
- **OnError**: throws <code>[Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError](src/resources/configuredaudiencemodelassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredaudiencemodelassociations.listCollaborationConfiguredAudienceModelAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCollaborationConfiguredAudienceModelAssociationsOutput, Configuredaudiencemodelassociations.ListCollaborationConfiguredAudienceModelAssociationsError&gt;</code>, with `result.value` of type <code>[ListCollaborationConfiguredAudienceModelAssociationsOutput](src/models/list-collaboration-configured-audience-model-associations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConfiguredAudienceModelAssociations(request: Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListConfiguredAudienceModelAssociationsOutput, Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about requested configured audience model associations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredaudiencemodelassociations.listConfiguredAudienceModelAssociations({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListConfiguredAudienceModelAssociationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredaudiencemodelassociations
  .listConfiguredAudienceModelAssociations({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConfiguredAudienceModelAssociationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for a membership that contains the configured audience model associations that you want to retrieve. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredaudiencemodelassociations.listConfiguredAudienceModelAssociations(request)`

- **OnSuccess**: <code>[ListConfiguredAudienceModelAssociationsOutput](src/models/list-configured-audience-model-associations-output.ts)</code>
- **OnError**: throws <code>[Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError](src/resources/configuredaudiencemodelassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredaudiencemodelassociations.listConfiguredAudienceModelAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConfiguredAudienceModelAssociationsOutput, Configuredaudiencemodelassociations.ListConfiguredAudienceModelAssociationsError&gt;</code>, with `result.value` of type <code>[ListConfiguredAudienceModelAssociationsOutput](src/models/list-configured-audience-model-associations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConfiguredAudienceModelAssociation(request: Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationRequest, options?: RequestOptions): ApiPromise&lt;UpdateConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details necessary to update a configured audience model association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredaudiencemodelassociations.updateConfiguredAudienceModelAssociation({
    configuredAudienceModelAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateConfiguredAudienceModelAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredaudiencemodelassociations
  .updateConfiguredAudienceModelAssociation({
    configuredAudienceModelAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConfiguredAudienceModelAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredAudienceModelAssociationIdentifier</code> | <code>string</code> | A unique identifier for the configured audience model association that you want to update. |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier of the membership that contains the configured audience model association that you want to update. |
| <code>body?</code> | <code>[MembershipsConfiguredaudiencemodelassociationsRequestUpdateConfiguredAudienceModelAssociation](src/models/memberships-configuredaudiencemodelassociations-request-update-configured-audience-model-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredaudiencemodelassociations.updateConfiguredAudienceModelAssociation(request)`

- **OnSuccess**: <code>[UpdateConfiguredAudienceModelAssociationOutput](src/models/update-configured-audience-model-association-output.ts)</code>
- **OnError**: throws <code>[Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError](src/resources/configuredaudiencemodelassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredaudiencemodelassociations.updateConfiguredAudienceModelAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConfiguredAudienceModelAssociationOutput, Configuredaudiencemodelassociations.UpdateConfiguredAudienceModelAssociationError&gt;</code>, with `result.value` of type <code>[UpdateConfiguredAudienceModelAssociationOutput](src/models/update-configured-audience-model-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Configuredtableassociations

> Source: [Configuredtableassociations](src/resources/configuredtableassociations.ts)

<details>
<summary><code>createConfiguredTableAssociation(request: Configuredtableassociations.CreateConfiguredTableAssociationRequest, options?: RequestOptions): ApiPromise&lt;CreateConfiguredTableAssociationOutput, Configuredtableassociations.CreateConfiguredTableAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a configured table association. A configured table association links a configured table with a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredtableassociations.createConfiguredTableAssociation({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateConfiguredTableAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredtableassociations.CreateConfiguredTableAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredtableassociations
  .createConfiguredTableAssociation({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConfiguredTableAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. The configured table is associated to the collaboration that this membership belongs to. Currently accepts a membership ID. |
| <code>body?</code> | <code>[MembershipsConfiguredTableAssociationsRequest](src/models/memberships-configured-table-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredtableassociations.createConfiguredTableAssociation(request)`

- **OnSuccess**: <code>[CreateConfiguredTableAssociationOutput](src/models/create-configured-table-association-output.ts)</code>
- **OnError**: throws <code>[Configuredtableassociations.CreateConfiguredTableAssociationError](src/resources/configuredtableassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredtableassociations.createConfiguredTableAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConfiguredTableAssociationOutput, Configuredtableassociations.CreateConfiguredTableAssociationError&gt;</code>, with `result.value` of type <code>[CreateConfiguredTableAssociationOutput](src/models/create-configured-table-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfiguredTableAssociation(request: Configuredtableassociations.DeleteConfiguredTableAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Configuredtableassociations.DeleteConfiguredTableAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a configured table association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredtableassociations.deleteConfiguredTableAssociation({
    configuredTableAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Configuredtableassociations.DeleteConfiguredTableAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredtableassociations
  .deleteConfiguredTableAssociation({
    configuredTableAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableAssociationIdentifier</code> | <code>string</code> | The unique ID for the configured table association to be deleted. Currently accepts the configured table ID. |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership that the configured table association belongs to. Currently accepts the membership ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredtableassociations.deleteConfiguredTableAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Configuredtableassociations.DeleteConfiguredTableAssociationError](src/resources/configuredtableassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredtableassociations.deleteConfiguredTableAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Configuredtableassociations.DeleteConfiguredTableAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConfiguredTableAssociation(request: Configuredtableassociations.GetConfiguredTableAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetConfiguredTableAssociationOutput, Configuredtableassociations.GetConfiguredTableAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a configured table association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredtableassociations.getConfiguredTableAssociation({
    configuredTableAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetConfiguredTableAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredtableassociations.GetConfiguredTableAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredtableassociations
  .getConfiguredTableAssociation({
    configuredTableAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConfiguredTableAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableAssociationIdentifier</code> | <code>string</code> | The unique ID for the configured table association to retrieve. Currently accepts the configured table ID. |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership that the configured table association belongs to. Currently accepts the membership ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredtableassociations.getConfiguredTableAssociation(request)`

- **OnSuccess**: <code>[GetConfiguredTableAssociationOutput](src/models/get-configured-table-association-output.ts)</code>
- **OnError**: throws <code>[Configuredtableassociations.GetConfiguredTableAssociationError](src/resources/configuredtableassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredtableassociations.getConfiguredTableAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConfiguredTableAssociationOutput, Configuredtableassociations.GetConfiguredTableAssociationError&gt;</code>, with `result.value` of type <code>[GetConfiguredTableAssociationOutput](src/models/get-configured-table-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConfiguredTableAssociations(request: Configuredtableassociations.ListConfiguredTableAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListConfiguredTableAssociationsOutput, Configuredtableassociations.ListConfiguredTableAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists configured table associations for a membership.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredtableassociations.listConfiguredTableAssociations({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListConfiguredTableAssociationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredtableassociations.ListConfiguredTableAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredtableassociations
  .listConfiguredTableAssociations({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConfiguredTableAssociationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership to list configured table associations for. Currently accepts the membership ID. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredtableassociations.listConfiguredTableAssociations(request)`

- **OnSuccess**: <code>[ListConfiguredTableAssociationsOutput](src/models/list-configured-table-associations-output.ts)</code>
- **OnError**: throws <code>[Configuredtableassociations.ListConfiguredTableAssociationsError](src/resources/configuredtableassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredtableassociations.listConfiguredTableAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConfiguredTableAssociationsOutput, Configuredtableassociations.ListConfiguredTableAssociationsError&gt;</code>, with `result.value` of type <code>[ListConfiguredTableAssociationsOutput](src/models/list-configured-table-associations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConfiguredTableAssociation(request: Configuredtableassociations.UpdateConfiguredTableAssociationRequest, options?: RequestOptions): ApiPromise&lt;UpdateConfiguredTableAssociationOutput, Configuredtableassociations.UpdateConfiguredTableAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a configured table association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuredtableassociations.updateConfiguredTableAssociation({
    configuredTableAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateConfiguredTableAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Configuredtableassociations.UpdateConfiguredTableAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuredtableassociations
  .updateConfiguredTableAssociation({
    configuredTableAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConfiguredTableAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configuredTableAssociationIdentifier</code> | <code>string</code> | The unique identifier for the configured table association to update. Currently accepts the configured table association ID. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique ID for the membership that the configured table association belongs to. |
| <code>body?</code> | <code>[MembershipsConfiguredTableAssociationsRequestUpdateConfiguredTableAssociation](src/models/memberships-configured-table-associations-request-update-configured-table-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuredtableassociations.updateConfiguredTableAssociation(request)`

- **OnSuccess**: <code>[UpdateConfiguredTableAssociationOutput](src/models/update-configured-table-association-output.ts)</code>
- **OnError**: throws <code>[Configuredtableassociations.UpdateConfiguredTableAssociationError](src/resources/configuredtableassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuredtableassociations.updateConfiguredTableAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConfiguredTableAssociationOutput, Configuredtableassociations.UpdateConfiguredTableAssociationError&gt;</code>, with `result.value` of type <code>[UpdateConfiguredTableAssociationOutput](src/models/update-configured-table-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Idmappingtables

> Source: [Idmappingtables](src/resources/idmappingtables.ts)

<details>
<summary><code>createIdMappingTable(request: Idmappingtables.CreateIdMappingTableRequest, options?: RequestOptions): ApiPromise&lt;CreateIdMappingTableOutput, Idmappingtables.CreateIdMappingTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an ID mapping table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingtables.createIdMappingTable({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateIdMappingTableOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingtables.CreateIdMappingTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingtables
  .createIdMappingTable({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIdMappingTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID mapping table. |
| <code>body?</code> | <code>[MembershipsIdmappingtablesRequest](src/models/memberships-idmappingtables-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingtables.createIdMappingTable(request)`

- **OnSuccess**: <code>[CreateIdMappingTableOutput](src/models/create-id-mapping-table-output.ts)</code>
- **OnError**: throws <code>[Idmappingtables.CreateIdMappingTableError](src/resources/idmappingtables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingtables.createIdMappingTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIdMappingTableOutput, Idmappingtables.CreateIdMappingTableError&gt;</code>, with `result.value` of type <code>[CreateIdMappingTableOutput](src/models/create-id-mapping-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIdMappingTable(request: Idmappingtables.DeleteIdMappingTableRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Idmappingtables.DeleteIdMappingTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an ID mapping table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingtables.deleteIdMappingTable({
    idMappingTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Idmappingtables.DeleteIdMappingTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingtables
  .deleteIdMappingTable({
    idMappingTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idMappingTableIdentifier</code> | <code>string</code> | The unique identifier of the ID mapping table that you want to delete. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID mapping table that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingtables.deleteIdMappingTable(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Idmappingtables.DeleteIdMappingTableError](src/resources/idmappingtables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingtables.deleteIdMappingTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Idmappingtables.DeleteIdMappingTableError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdMappingTable(request: Idmappingtables.GetIdMappingTableRequest, options?: RequestOptions): ApiPromise&lt;GetIdMappingTableOutput, Idmappingtables.GetIdMappingTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an ID mapping table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingtables.getIdMappingTable({
    idMappingTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetIdMappingTableOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingtables.GetIdMappingTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingtables
  .getIdMappingTable({
    idMappingTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIdMappingTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idMappingTableIdentifier</code> | <code>string</code> | The unique identifier of the ID mapping table identifier that you want to retrieve. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID mapping table that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingtables.getIdMappingTable(request)`

- **OnSuccess**: <code>[GetIdMappingTableOutput](src/models/get-id-mapping-table-output.ts)</code>
- **OnError**: throws <code>[Idmappingtables.GetIdMappingTableError](src/resources/idmappingtables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingtables.getIdMappingTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIdMappingTableOutput, Idmappingtables.GetIdMappingTableError&gt;</code>, with `result.value` of type <code>[GetIdMappingTableOutput](src/models/get-id-mapping-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdMappingTables(request: Idmappingtables.ListIdMappingTablesRequest, options?: RequestOptions): ApiPromise&lt;ListIdMappingTablesOutput, Idmappingtables.ListIdMappingTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of ID mapping tables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingtables.listIdMappingTables({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListIdMappingTablesOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingtables.ListIdMappingTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingtables
  .listIdMappingTables({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIdMappingTablesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID mapping tables that you want to view. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum size of the results that is returned per call. Service chooses a default if it has not been set. Service may return a nextToken even if the maximum results has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingtables.listIdMappingTables(request)`

- **OnSuccess**: <code>[ListIdMappingTablesOutput](src/models/list-id-mapping-tables-output.ts)</code>
- **OnError**: throws <code>[Idmappingtables.ListIdMappingTablesError](src/resources/idmappingtables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingtables.listIdMappingTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIdMappingTablesOutput, Idmappingtables.ListIdMappingTablesError&gt;</code>, with `result.value` of type <code>[ListIdMappingTablesOutput](src/models/list-id-mapping-tables-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIdMappingTable(request: Idmappingtables.UpdateIdMappingTableRequest, options?: RequestOptions): ApiPromise&lt;UpdateIdMappingTableOutput, Idmappingtables.UpdateIdMappingTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details that are necessary to update an ID mapping table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idmappingtables.updateIdMappingTable({
    idMappingTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateIdMappingTableOutput
} catch (err) {
  // TODO: Handle 'err' of type Idmappingtables.UpdateIdMappingTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idmappingtables
  .updateIdMappingTable({
    idMappingTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIdMappingTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idMappingTableIdentifier</code> | <code>string</code> | The unique identifier of the ID mapping table that you want to update. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID mapping table that you want to update. |
| <code>body?</code> | <code>[MembershipsIdmappingtablesRequestUpdateIdMappingTable](src/models/memberships-idmappingtables-request-update-id-mapping-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idmappingtables.updateIdMappingTable(request)`

- **OnSuccess**: <code>[UpdateIdMappingTableOutput](src/models/update-id-mapping-table-output.ts)</code>
- **OnError**: throws <code>[Idmappingtables.UpdateIdMappingTableError](src/resources/idmappingtables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idmappingtables.updateIdMappingTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIdMappingTableOutput, Idmappingtables.UpdateIdMappingTableError&gt;</code>, with `result.value` of type <code>[UpdateIdMappingTableOutput](src/models/update-id-mapping-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Idnamespaceassociations

> Source: [Idnamespaceassociations](src/resources/idnamespaceassociations.ts)

<details>
<summary><code>createIdNamespaceAssociation(request: Idnamespaceassociations.CreateIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise&lt;CreateIdNamespaceAssociationOutput, Idnamespaceassociations.CreateIdNamespaceAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an ID namespace association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaceassociations.createIdNamespaceAssociation({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateIdNamespaceAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaceassociations.CreateIdNamespaceAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaceassociations
  .createIdNamespaceAssociation({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIdNamespaceAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID namespace association. |
| <code>body?</code> | <code>[MembershipsIdnamespaceassociationsRequest](src/models/memberships-idnamespaceassociations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaceassociations.createIdNamespaceAssociation(request)`

- **OnSuccess**: <code>[CreateIdNamespaceAssociationOutput](src/models/create-id-namespace-association-output.ts)</code>
- **OnError**: throws <code>[Idnamespaceassociations.CreateIdNamespaceAssociationError](src/resources/idnamespaceassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaceassociations.createIdNamespaceAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIdNamespaceAssociationOutput, Idnamespaceassociations.CreateIdNamespaceAssociationError&gt;</code>, with `result.value` of type <code>[CreateIdNamespaceAssociationOutput](src/models/create-id-namespace-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIdNamespaceAssociation(request: Idnamespaceassociations.DeleteIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Idnamespaceassociations.DeleteIdNamespaceAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an ID namespace association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaceassociations.deleteIdNamespaceAssociation({
    idNamespaceAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaceassociations.DeleteIdNamespaceAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaceassociations
  .deleteIdNamespaceAssociation({
    idNamespaceAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idNamespaceAssociationIdentifier</code> | <code>string</code> | The unique identifier of the ID namespace association that you want to delete. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID namespace association that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaceassociations.deleteIdNamespaceAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Idnamespaceassociations.DeleteIdNamespaceAssociationError](src/resources/idnamespaceassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaceassociations.deleteIdNamespaceAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Idnamespaceassociations.DeleteIdNamespaceAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCollaborationIdNamespaceAssociation(request: Idnamespaceassociations.GetCollaborationIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetCollaborationIdNamespaceAssociationOutput, Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an ID namespace association from a specific collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaceassociations.getCollaborationIdNamespaceAssociation({
    collaborationIdentifier: "some example string",
    idNamespaceAssociationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetCollaborationIdNamespaceAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaceassociations
  .getCollaborationIdNamespaceAssociation({
    collaborationIdentifier: "some example string",
    idNamespaceAssociationIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCollaborationIdNamespaceAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The unique identifier of the collaboration that contains the ID namespace association that you want to retrieve. |
| <code>idNamespaceAssociationIdentifier</code> | <code>string</code> | The unique identifier of the ID namespace association that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaceassociations.getCollaborationIdNamespaceAssociation(request)`

- **OnSuccess**: <code>[GetCollaborationIdNamespaceAssociationOutput](src/models/get-collaboration-id-namespace-association-output.ts)</code>
- **OnError**: throws <code>[Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError](src/resources/idnamespaceassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaceassociations.getCollaborationIdNamespaceAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCollaborationIdNamespaceAssociationOutput, Idnamespaceassociations.GetCollaborationIdNamespaceAssociationError&gt;</code>, with `result.value` of type <code>[GetCollaborationIdNamespaceAssociationOutput](src/models/get-collaboration-id-namespace-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIdNamespaceAssociation(request: Idnamespaceassociations.GetIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetIdNamespaceAssociationOutput, Idnamespaceassociations.GetIdNamespaceAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an ID namespace association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaceassociations.getIdNamespaceAssociation({
    idNamespaceAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetIdNamespaceAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaceassociations.GetIdNamespaceAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaceassociations
  .getIdNamespaceAssociation({
    idNamespaceAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIdNamespaceAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idNamespaceAssociationIdentifier</code> | <code>string</code> | The unique identifier of the ID namespace association that you want to retrieve. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID namespace association that you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaceassociations.getIdNamespaceAssociation(request)`

- **OnSuccess**: <code>[GetIdNamespaceAssociationOutput](src/models/get-id-namespace-association-output.ts)</code>
- **OnError**: throws <code>[Idnamespaceassociations.GetIdNamespaceAssociationError](src/resources/idnamespaceassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaceassociations.getIdNamespaceAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIdNamespaceAssociationOutput, Idnamespaceassociations.GetIdNamespaceAssociationError&gt;</code>, with `result.value` of type <code>[GetIdNamespaceAssociationOutput](src/models/get-id-namespace-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollaborationIdNamespaceAssociations(request: Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListCollaborationIdNamespaceAssociationsOutput, Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the ID namespace associations in a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaceassociations.listCollaborationIdNamespaceAssociations({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListCollaborationIdNamespaceAssociationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaceassociations
  .listCollaborationIdNamespaceAssociations({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCollaborationIdNamespaceAssociationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The unique identifier of the collaboration that contains the ID namespace associations that you want to retrieve. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum size of the results that is returned per call. Service chooses a default if it has not been set. Service may return a nextToken even if the maximum results has not been met.&gt; |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaceassociations.listCollaborationIdNamespaceAssociations(request)`

- **OnSuccess**: <code>[ListCollaborationIdNamespaceAssociationsOutput](src/models/list-collaboration-id-namespace-associations-output.ts)</code>
- **OnError**: throws <code>[Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError](src/resources/idnamespaceassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaceassociations.listCollaborationIdNamespaceAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCollaborationIdNamespaceAssociationsOutput, Idnamespaceassociations.ListCollaborationIdNamespaceAssociationsError&gt;</code>, with `result.value` of type <code>[ListCollaborationIdNamespaceAssociationsOutput](src/models/list-collaboration-id-namespace-associations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIdNamespaceAssociations(request: Idnamespaceassociations.ListIdNamespaceAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListIdNamespaceAssociationsOutput, Idnamespaceassociations.ListIdNamespaceAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of ID namespace associations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaceassociations.listIdNamespaceAssociations({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListIdNamespaceAssociationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaceassociations.ListIdNamespaceAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaceassociations
  .listIdNamespaceAssociations({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIdNamespaceAssociationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID namespace association that you want to view. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum size of the results that is returned per call. Service chooses a default if it has not been set. Service may return a nextToken even if the maximum results has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaceassociations.listIdNamespaceAssociations(request)`

- **OnSuccess**: <code>[ListIdNamespaceAssociationsOutput](src/models/list-id-namespace-associations-output.ts)</code>
- **OnError**: throws <code>[Idnamespaceassociations.ListIdNamespaceAssociationsError](src/resources/idnamespaceassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaceassociations.listIdNamespaceAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIdNamespaceAssociationsOutput, Idnamespaceassociations.ListIdNamespaceAssociationsError&gt;</code>, with `result.value` of type <code>[ListIdNamespaceAssociationsOutput](src/models/list-id-namespace-associations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIdNamespaceAssociation(request: Idnamespaceassociations.UpdateIdNamespaceAssociationRequest, options?: RequestOptions): ApiPromise&lt;UpdateIdNamespaceAssociationOutput, Idnamespaceassociations.UpdateIdNamespaceAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details that are necessary to update an ID namespace association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.idnamespaceassociations.updateIdNamespaceAssociation({
    idNamespaceAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateIdNamespaceAssociationOutput
} catch (err) {
  // TODO: Handle 'err' of type Idnamespaceassociations.UpdateIdNamespaceAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.idnamespaceassociations
  .updateIdNamespaceAssociation({
    idNamespaceAssociationIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIdNamespaceAssociationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idNamespaceAssociationIdentifier</code> | <code>string</code> | The unique identifier of the ID namespace association that you want to update. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID namespace association that you want to update. |
| <code>body?</code> | <code>[MembershipsIdnamespaceassociationsRequestUpdateIdNamespaceAssociation](src/models/memberships-idnamespaceassociations-request-update-id-namespace-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.idnamespaceassociations.updateIdNamespaceAssociation(request)`

- **OnSuccess**: <code>[UpdateIdNamespaceAssociationOutput](src/models/update-id-namespace-association-output.ts)</code>
- **OnError**: throws <code>[Idnamespaceassociations.UpdateIdNamespaceAssociationError](src/resources/idnamespaceassociations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.idnamespaceassociations.updateIdNamespaceAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIdNamespaceAssociationOutput, Idnamespaceassociations.UpdateIdNamespaceAssociationError&gt;</code>, with `result.value` of type <code>[UpdateIdNamespaceAssociationOutput](src/models/update-id-namespace-association-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Intermediatetables

> Source: [Intermediatetables](src/resources/intermediatetables.ts)

<details>
<summary><code>createIntermediateTable(request: Intermediatetables.CreateIntermediateTableRequest, options?: RequestOptions): ApiPromise&lt;CreateIntermediateTableOutput, Intermediatetables.CreateIntermediateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an intermediate table in a membership. The intermediate table is owned by the member with the CAN_QUERY ability. To populate the table with results, use PopulateIntermediateTable.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.intermediatetables.createIntermediateTable({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreateIntermediateTableOutput
} catch (err) {
  // TODO: Handle 'err' of type Intermediatetables.CreateIntermediateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.intermediatetables
  .createIntermediateTable({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIntermediateTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership where the intermediate table is created. |
| <code>body?</code> | <code>[MembershipsIntermediateTablesRequest](src/models/memberships-intermediate-tables-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.intermediatetables.createIntermediateTable(request)`

- **OnSuccess**: <code>[CreateIntermediateTableOutput](src/models/create-intermediate-table-output.ts)</code>
- **OnError**: throws <code>[Intermediatetables.CreateIntermediateTableError](src/resources/intermediatetables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.intermediatetables.createIntermediateTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIntermediateTableOutput, Intermediatetables.CreateIntermediateTableError&gt;</code>, with `result.value` of type <code>[CreateIntermediateTableOutput](src/models/create-intermediate-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIntermediateTable(request: Intermediatetables.DeleteIntermediateTableRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Intermediatetables.DeleteIntermediateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an intermediate table. The delete is idempotent. Only the intermediate table owner can call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.intermediatetables.deleteIntermediateTable({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Intermediatetables.DeleteIntermediateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.intermediatetables
  .deleteIntermediateTable({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.intermediatetables.deleteIntermediateTable(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Intermediatetables.DeleteIntermediateTableError](src/resources/intermediatetables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.intermediatetables.deleteIntermediateTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Intermediatetables.DeleteIntermediateTableError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIntermediateTable(request: Intermediatetables.GetIntermediateTableRequest, options?: RequestOptions): ApiPromise&lt;GetIntermediateTableOutput, Intermediatetables.GetIntermediateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an intermediate table. Returns the full details of the intermediate table, including schema, table dependencies, inherited constraints, child resources, and status. Only the intermediate table owner can call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.intermediatetables.getIntermediateTable({
    intermediateTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetIntermediateTableOutput
} catch (err) {
  // TODO: Handle 'err' of type Intermediatetables.GetIntermediateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.intermediatetables
  .getIntermediateTable({
    intermediateTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIntermediateTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table to retrieve. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.intermediatetables.getIntermediateTable(request)`

- **OnSuccess**: <code>[GetIntermediateTableOutput](src/models/get-intermediate-table-output.ts)</code>
- **OnError**: throws <code>[Intermediatetables.GetIntermediateTableError](src/resources/intermediatetables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.intermediatetables.getIntermediateTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIntermediateTableOutput, Intermediatetables.GetIntermediateTableError&gt;</code>, with `result.value` of type <code>[GetIntermediateTableOutput](src/models/get-intermediate-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIntermediateTables(request: Intermediatetables.ListIntermediateTablesRequest, options?: RequestOptions): ApiPromise&lt;ListIntermediateTablesOutput, Intermediatetables.ListIntermediateTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists intermediate tables owned by the caller in a membership. We recommend using pagination to ensure that the operation returns quickly and successfully.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.intermediatetables.listIntermediateTables({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListIntermediateTablesOutput
} catch (err) {
  // TODO: Handle 'err' of type Intermediatetables.ListIntermediateTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.intermediatetables
  .listIntermediateTables({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIntermediateTablesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership for which to list intermediate tables. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a nextToken even if the maxResults value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.intermediatetables.listIntermediateTables(request)`

- **OnSuccess**: <code>[ListIntermediateTablesOutput](src/models/list-intermediate-tables-output.ts)</code>
- **OnError**: throws <code>[Intermediatetables.ListIntermediateTablesError](src/resources/intermediatetables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.intermediatetables.listIntermediateTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIntermediateTablesOutput, Intermediatetables.ListIntermediateTablesError&gt;</code>, with `result.value` of type <code>[ListIntermediateTablesOutput](src/models/list-intermediate-tables-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIntermediateTable(request: Intermediatetables.UpdateIntermediateTableRequest, options?: RequestOptions): ApiPromise&lt;UpdateIntermediateTableOutput, Intermediatetables.UpdateIntermediateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an intermediate table. You can update the description, KMS key ARN, and column types of existing columns. Only the intermediate table owner can call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.intermediatetables.updateIntermediateTable({
    intermediateTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateIntermediateTableOutput
} catch (err) {
  // TODO: Handle 'err' of type Intermediatetables.UpdateIntermediateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.intermediatetables
  .updateIntermediateTable({
    intermediateTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateIntermediateTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table to update. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |
| <code>body?</code> | <code>[MembershipsIntermediateTablesRequestUpdateIntermediateTable](src/models/memberships-intermediate-tables-request-update-intermediate-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.intermediatetables.updateIntermediateTable(request)`

- **OnSuccess**: <code>[UpdateIntermediateTableOutput](src/models/update-intermediate-table-output.ts)</code>
- **OnError**: throws <code>[Intermediatetables.UpdateIntermediateTableError](src/resources/intermediatetables.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.intermediatetables.updateIntermediateTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateIntermediateTableOutput, Intermediatetables.UpdateIntermediateTableError&gt;</code>, with `result.value` of type <code>[UpdateIntermediateTableOutput](src/models/update-intermediate-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Memberships

> Source: [Memberships](src/resources/memberships.ts)

<details>
<summary><code>createMembership(request?: Memberships.CreateMembershipRequest, options?: RequestOptions): ApiPromise&lt;CreateMembershipOutput, Memberships.CreateMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a membership for a specific collaboration identifier and joins the collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberships.createMembership();
  // TODO: Handle 'response' of type CreateMembershipOutput
} catch (err) {
  // TODO: Handle 'err' of type Memberships.CreateMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberships.createMembership().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMembershipOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MembershipsRequest](src/models/memberships-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberships.createMembership(request)`

- **OnSuccess**: <code>[CreateMembershipOutput](src/models/create-membership-output.ts)</code>
- **OnError**: throws <code>[Memberships.CreateMembershipError](src/resources/memberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberships.createMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMembershipOutput, Memberships.CreateMembershipError&gt;</code>, with `result.value` of type <code>[CreateMembershipOutput](src/models/create-membership-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMembership(request: Memberships.DeleteMembershipRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Memberships.DeleteMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified membership. All resources under a membership must be deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberships.deleteMembership({ membershipIdentifier: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Memberships.DeleteMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberships
  .deleteMembership({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberships.deleteMembership(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Memberships.DeleteMembershipError](src/resources/memberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberships.deleteMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Memberships.DeleteMembershipError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMembership(request: Memberships.GetMembershipRequest, options?: RequestOptions): ApiPromise&lt;GetMembershipOutput, Memberships.GetMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a specified membership for an identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberships.getMembership({ membershipIdentifier: "some example string" });
  // TODO: Handle 'response' of type GetMembershipOutput
} catch (err) {
  // TODO: Handle 'err' of type Memberships.GetMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberships
  .getMembership({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMembershipOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberships.getMembership(request)`

- **OnSuccess**: <code>[GetMembershipOutput](src/models/get-membership-output.ts)</code>
- **OnError**: throws <code>[Memberships.GetMembershipError](src/resources/memberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberships.getMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMembershipOutput, Memberships.GetMembershipError&gt;</code>, with `result.value` of type <code>[GetMembershipOutput](src/models/get-membership-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMemberships(request?: Memberships.ListMembershipsRequest, options?: RequestOptions): ApiPromise&lt;ListMembershipsOutput, Memberships.ListMembershipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all memberships resources within the caller's account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberships.listMemberships();
  // TODO: Handle 'response' of type ListMembershipsOutput
} catch (err) {
  // TODO: Handle 'err' of type Memberships.ListMembershipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberships.listMemberships().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembershipsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |
| <code>status?</code> | <code>string</code> | A filter which will return only memberships in the specified status. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberships.listMemberships(request)`

- **OnSuccess**: <code>[ListMembershipsOutput](src/models/list-memberships-output.ts)</code>
- **OnError**: throws <code>[Memberships.ListMembershipsError](src/resources/memberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberships.listMemberships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembershipsOutput, Memberships.ListMembershipsError&gt;</code>, with `result.value` of type <code>[ListMembershipsOutput](src/models/list-memberships-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMembership(request: Memberships.UpdateMembershipRequest, options?: RequestOptions): ApiPromise&lt;UpdateMembershipOutput, Memberships.UpdateMembershipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a membership.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberships.updateMembership({ membershipIdentifier: "some example string" });
  // TODO: Handle 'response' of type UpdateMembershipOutput
} catch (err) {
  // TODO: Handle 'err' of type Memberships.UpdateMembershipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberships
  .updateMembership({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMembershipOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership. |
| <code>body?</code> | <code>[MembershipsRequestUpdateMembership](src/models/memberships-request-update-membership.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberships.updateMembership(request)`

- **OnSuccess**: <code>[UpdateMembershipOutput](src/models/update-membership-output.ts)</code>
- **OnError**: throws <code>[Memberships.UpdateMembershipError](src/resources/memberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberships.updateMembership(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMembershipOutput, Memberships.UpdateMembershipError&gt;</code>, with `result.value` of type <code>[UpdateMembershipOutput](src/models/update-membership-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>batchGetCollaborationAnalysisTemplate(request: Operations.BatchGetCollaborationAnalysisTemplateRequest, options?: RequestOptions): ApiPromise&lt;BatchGetCollaborationAnalysisTemplateOutput, Operations.BatchGetCollaborationAnalysisTemplateApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple analysis templates within a collaboration by their Amazon Resource Names (ARNs).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetCollaborationAnalysisTemplate({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type BatchGetCollaborationAnalysisTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetCollaborationAnalysisTemplateApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetCollaborationAnalysisTemplate({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetCollaborationAnalysisTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the analysis templates belong to. Currently accepts collaboration ID. |
| <code>body?</code> | <code>[CollaborationsBatchAnalysistemplatesRequest](src/models/collaborations-batch-analysistemplates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetCollaborationAnalysisTemplate(request)`

- **OnSuccess**: <code>[BatchGetCollaborationAnalysisTemplateOutput](src/models/batch-get-collaboration-analysis-template-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetCollaborationAnalysisTemplateApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetCollaborationAnalysisTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetCollaborationAnalysisTemplateOutput, Operations.BatchGetCollaborationAnalysisTemplateApiError&gt;</code>, with `result.value` of type <code>[BatchGetCollaborationAnalysisTemplateOutput](src/models/batch-get-collaboration-analysis-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetSchema(request: Operations.BatchGetSchemaRequest, options?: RequestOptions): ApiPromise&lt;BatchGetSchemaOutput, Operations.BatchGetSchemaApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple schemas by their identifiers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetSchema({ collaborationIdentifier: "some example string" });
  // TODO: Handle 'response' of type BatchGetSchemaOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetSchemaApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetSchema({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetSchemaOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the schemas belong to. Currently accepts collaboration ID. |
| <code>body?</code> | <code>[CollaborationsBatchSchemaRequest](src/models/collaborations-batch-schema-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetSchema(request)`

- **OnSuccess**: <code>[BatchGetSchemaOutput](src/models/batch-get-schema-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetSchemaApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetSchemaOutput, Operations.BatchGetSchemaApiError&gt;</code>, with `result.value` of type <code>[BatchGetSchemaOutput](src/models/batch-get-schema-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetSchemaAnalysisRule(request: Operations.BatchGetSchemaAnalysisRuleRequest, options?: RequestOptions): ApiPromise&lt;BatchGetSchemaAnalysisRuleOutput, Operations.BatchGetSchemaAnalysisRuleApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves multiple analysis rule schemas.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetSchemaAnalysisRule({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type BatchGetSchemaAnalysisRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetSchemaAnalysisRuleApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetSchemaAnalysisRule({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetSchemaAnalysisRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The unique identifier of the collaboration that contains the schema analysis rule. |
| <code>body?</code> | <code>[CollaborationsBatchSchemaAnalysisRuleRequest](src/models/collaborations-batch-schema-analysis-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetSchemaAnalysisRule(request)`

- **OnSuccess**: <code>[BatchGetSchemaAnalysisRuleOutput](src/models/batch-get-schema-analysis-rule-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetSchemaAnalysisRuleApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetSchemaAnalysisRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetSchemaAnalysisRuleOutput, Operations.BatchGetSchemaAnalysisRuleApiError&gt;</code>, with `result.value` of type <code>[BatchGetSchemaAnalysisRuleOutput](src/models/batch-get-schema-analysis-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMember(request: Operations.DeleteMemberRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified member from a collaboration. The removed member is placed in the Removed status and can't interact with the collaboration. The removed member's data is inaccessible to active members of the collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteMember({
    collaborationIdentifier: "some example string",
    accountId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteMember({ collaborationIdentifier: "some example string", accountId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The unique identifier for the associated collaboration. |
| <code>accountId</code> | <code>string</code> | The account ID of the member to remove. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteMember(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteMemberError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteMemberError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disallowIntermediateTable(request: Operations.DisallowIntermediateTableRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DisallowIntermediateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Marks an intermediate table as invalid when it references the caller's base table. The data provider (base table owner) calls this operation, not the intermediate table owner. By default, the operation also marks all descendant intermediate tables as invalid.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disallowIntermediateTable({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisallowIntermediateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disallowIntermediateTable({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table to disallow. |
| <code>body?</code> | <code>[MembershipsDisallowIntermediateTableRequest](src/models/memberships-disallow-intermediate-table-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disallowIntermediateTable(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DisallowIntermediateTableError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disallowIntermediateTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DisallowIntermediateTableError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSchema(request: Operations.GetSchemaRequest, options?: RequestOptions): ApiPromise&lt;GetSchemaOutput, Operations.GetSchemaError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the schema for a relation within a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSchema({
    collaborationIdentifier: "some example string",
    name: "some example string",
  });
  // TODO: Handle 'response' of type GetSchemaOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSchemaError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSchema({ collaborationIdentifier: "some example string", name: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSchemaOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the schema belongs to. Currently accepts a collaboration ID. |
| <code>name</code> | <code>string</code> | The name of the relation to retrieve the schema for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSchema(request)`

- **OnSuccess**: <code>[GetSchemaOutput](src/models/get-schema-output.ts)</code>
- **OnError**: throws <code>[Operations.GetSchemaError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSchema(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSchemaOutput, Operations.GetSchemaError&gt;</code>, with `result.value` of type <code>[GetSchemaOutput](src/models/get-schema-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollaborationPrivacyBudgets(request: Operations.ListCollaborationPrivacyBudgetsRequest, options?: RequestOptions): ApiPromise&lt;ListCollaborationPrivacyBudgetsOutput, Operations.ListCollaborationPrivacyBudgetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array that summarizes each privacy budget in a specified collaboration. The summary includes the collaboration ARN, creation time, creating account, and privacy budget details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCollaborationPrivacyBudgets({
    collaborationIdentifier: "some example string",
    privacyBudgetType: PrivacyBudgetType.DifferentialPrivacy,
  });
  // TODO: Handle 'response' of type ListCollaborationPrivacyBudgetsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCollaborationPrivacyBudgetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listCollaborationPrivacyBudgets({
    collaborationIdentifier: "some example string",
    privacyBudgetType: PrivacyBudgetType.DifferentialPrivacy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCollaborationPrivacyBudgetsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for one of your collaborations. |
| <code>privacyBudgetType</code> | <code>[PrivacyBudgetType](src/models/privacy-budget-type.ts)</code> | Specifies the type of the privacy budget. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>accessBudgetResourceArn?</code> | <code>string</code> | The Amazon Resource Name (ARN) of the Configured Table Association (ConfiguredTableAssociation) used to filter privacy budgets. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCollaborationPrivacyBudgets(request)`

- **OnSuccess**: <code>[ListCollaborationPrivacyBudgetsOutput](src/models/list-collaboration-privacy-budgets-output.ts)</code>
- **OnError**: throws <code>[Operations.ListCollaborationPrivacyBudgetsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCollaborationPrivacyBudgets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCollaborationPrivacyBudgetsOutput, Operations.ListCollaborationPrivacyBudgetsError&gt;</code>, with `result.value` of type <code>[ListCollaborationPrivacyBudgetsOutput](src/models/list-collaboration-privacy-budgets-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIntermediateTableVersions(request: Operations.ListIntermediateTableVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListIntermediateTableVersionsOutput, Operations.ListIntermediateTableVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the version history of an intermediate table. Each call to PopulateIntermediateTable creates a new version. We recommend using pagination to ensure that the operation returns quickly and successfully.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listIntermediateTableVersions({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListIntermediateTableVersionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListIntermediateTableVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listIntermediateTableVersions({
    membershipIdentifier: "some example string",
    intermediateTableIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIntermediateTableVersionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table for which to list versions. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a nextToken even if the maxResults value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listIntermediateTableVersions(request)`

- **OnSuccess**: <code>[ListIntermediateTableVersionsOutput](src/models/list-intermediate-table-versions-output.ts)</code>
- **OnError**: throws <code>[Operations.ListIntermediateTableVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listIntermediateTableVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIntermediateTableVersionsOutput, Operations.ListIntermediateTableVersionsError&gt;</code>, with `result.value` of type <code>[ListIntermediateTableVersionsOutput](src/models/list-intermediate-table-versions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMembers(request: Operations.ListMembersRequest, options?: RequestOptions): ApiPromise&lt;ListMembersOutput, Operations.ListMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all members within a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listMembers({ collaborationIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListMembersOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listMembers({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembersOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | The identifier of the collaboration in which the members are listed. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listMembers(request)`

- **OnSuccess**: <code>[ListMembersOutput](src/models/list-members-output.ts)</code>
- **OnError**: throws <code>[Operations.ListMembersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembersOutput, Operations.ListMembersError&gt;</code>, with `result.value` of type <code>[ListMembersOutput](src/models/list-members-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPrivacyBudgets(request: Operations.ListPrivacyBudgetsRequest, options?: RequestOptions): ApiPromise&lt;ListPrivacyBudgetsOutput, Operations.ListPrivacyBudgetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about the privacy budgets in a specified membership.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPrivacyBudgets({
    membershipIdentifier: "some example string",
    privacyBudgetType: PrivacyBudgetType.DifferentialPrivacy,
  });
  // TODO: Handle 'response' of type ListPrivacyBudgetsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPrivacyBudgetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPrivacyBudgets({
    membershipIdentifier: "some example string",
    privacyBudgetType: PrivacyBudgetType.DifferentialPrivacy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPrivacyBudgetsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. The privacy budget is retrieved from the collaboration that this membership belongs to. Accepts a membership ID. |
| <code>privacyBudgetType</code> | <code>[PrivacyBudgetType](src/models/privacy-budget-type.ts)</code> | The privacy budget type. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |
| <code>accessBudgetResourceArn?</code> | <code>string</code> | The Amazon Resource Name (ARN) of the access budget resource to filter privacy budgets by. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPrivacyBudgets(request)`

- **OnSuccess**: <code>[ListPrivacyBudgetsOutput](src/models/list-privacy-budgets-output.ts)</code>
- **OnError**: throws <code>[Operations.ListPrivacyBudgetsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPrivacyBudgets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPrivacyBudgetsOutput, Operations.ListPrivacyBudgetsError&gt;</code>, with `result.value` of type <code>[ListPrivacyBudgetsOutput](src/models/list-privacy-budgets-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSchemas(request: Operations.ListSchemasRequest, options?: RequestOptions): ApiPromise&lt;ListSchemasOutput, Operations.ListSchemasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the schemas for relations within a collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listSchemas({ collaborationIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListSchemasOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSchemasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listSchemas({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSchemasOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for the collaboration that the schema belongs to. Currently accepts a collaboration ID. |
| <code>schemaType?</code> | <code>[SchemaType](src/models/schema-type.ts)</code> | If present, filter schemas by schema type. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSchemas(request)`

- **OnSuccess**: <code>[ListSchemasOutput](src/models/list-schemas-output.ts)</code>
- **OnError**: throws <code>[Operations.ListSchemasError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSchemas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSchemasOutput, Operations.ListSchemasError&gt;</code>, with `result.value` of type <code>[ListSchemasOutput](src/models/list-schemas-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>populateIdMappingTable(request: Operations.PopulateIdMappingTableRequest, options?: RequestOptions): ApiPromise&lt;PopulateIdMappingTableOutput, Operations.PopulateIdMappingTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Defines the information that's necessary to populate an ID mapping table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.populateIdMappingTable({
    idMappingTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type PopulateIdMappingTableOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.PopulateIdMappingTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .populateIdMappingTable({
    idMappingTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PopulateIdMappingTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>idMappingTableIdentifier</code> | <code>string</code> | The unique identifier of the ID mapping table that you want to populate. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the ID mapping table that you want to populate. |
| <code>body?</code> | <code>[MembershipsIdmappingtablesPopulateRequest](src/models/memberships-idmappingtables-populate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.populateIdMappingTable(request)`

- **OnSuccess**: <code>[PopulateIdMappingTableOutput](src/models/populate-id-mapping-table-output.ts)</code>
- **OnError**: throws <code>[Operations.PopulateIdMappingTableError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.populateIdMappingTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PopulateIdMappingTableOutput, Operations.PopulateIdMappingTableError&gt;</code>, with `result.value` of type <code>[PopulateIdMappingTableOutput](src/models/populate-id-mapping-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>populateIntermediateTable(request: Operations.PopulateIntermediateTableRequest, options?: RequestOptions): ApiPromise&lt;PopulateIntermediateTableOutput, Operations.PopulateIntermediateTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs the stored query of an intermediate table and makes the results available for querying. Each call creates a new version. Use GetProtectedQuery with the returned analysis ID to track progress. Only the intermediate table owner can call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.populateIntermediateTable({
    intermediateTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type PopulateIntermediateTableOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.PopulateIntermediateTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .populateIntermediateTable({
    intermediateTableIdentifier: "some example string",
    membershipIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PopulateIntermediateTableOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>intermediateTableIdentifier</code> | <code>string</code> | The unique identifier of the intermediate table to populate. |
| <code>membershipIdentifier</code> | <code>string</code> | The unique identifier of the membership that contains the intermediate table. |
| <code>body?</code> | <code>[MembershipsIntermediateTablesPopulateRequest](src/models/memberships-intermediate-tables-populate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.populateIntermediateTable(request)`

- **OnSuccess**: <code>[PopulateIntermediateTableOutput](src/models/populate-intermediate-table-output.ts)</code>
- **OnError**: throws <code>[Operations.PopulateIntermediateTableError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.populateIntermediateTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PopulateIntermediateTableOutput, Operations.PopulateIntermediateTableError&gt;</code>, with `result.value` of type <code>[PopulateIntermediateTableOutput](src/models/populate-intermediate-table-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>previewPrivacyImpact(request: Operations.PreviewPrivacyImpactRequest, options?: RequestOptions): ApiPromise&lt;PreviewPrivacyImpactOutput, Operations.PreviewPrivacyImpactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

An estimate of the number of aggregation functions that the member who can query can run given epsilon and noise parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.previewPrivacyImpact({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type PreviewPrivacyImpactOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.PreviewPrivacyImpactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .previewPrivacyImpact({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PreviewPrivacyImpactOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. Accepts a membership ID. |
| <code>body?</code> | <code>[MembershipsPreviewprivacyimpactRequest](src/models/memberships-previewprivacyimpact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.previewPrivacyImpact(request)`

- **OnSuccess**: <code>[PreviewPrivacyImpactOutput](src/models/preview-privacy-impact-output.ts)</code>
- **OnError**: throws <code>[Operations.PreviewPrivacyImpactError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.previewPrivacyImpact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PreviewPrivacyImpactOutput, Operations.PreviewPrivacyImpactError&gt;</code>, with `result.value` of type <code>[PreviewPrivacyImpactOutput](src/models/preview-privacy-impact-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Privacybudgettemplates

> Source: [Privacybudgettemplates](src/resources/privacybudgettemplates.ts)

<details>
<summary><code>createPrivacyBudgetTemplate(request: Privacybudgettemplates.CreatePrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise&lt;CreatePrivacyBudgetTemplateOutput, Privacybudgettemplates.CreatePrivacyBudgetTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a privacy budget template for a specified collaboration. Each collaboration can have only one privacy budget template. If you need to change the privacy budget template, use the UpdatePrivacyBudgetTemplate operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.privacybudgettemplates.createPrivacyBudgetTemplate({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type CreatePrivacyBudgetTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Privacybudgettemplates.CreatePrivacyBudgetTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.privacybudgettemplates
  .createPrivacyBudgetTemplate({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePrivacyBudgetTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. The privacy budget template is created in the collaboration that this membership belongs to. Accepts a membership ID. |
| <code>body?</code> | <code>[MembershipsPrivacybudgettemplatesRequest](src/models/memberships-privacybudgettemplates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.privacybudgettemplates.createPrivacyBudgetTemplate(request)`

- **OnSuccess**: <code>[CreatePrivacyBudgetTemplateOutput](src/models/create-privacy-budget-template-output.ts)</code>
- **OnError**: throws <code>[Privacybudgettemplates.CreatePrivacyBudgetTemplateError](src/resources/privacybudgettemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.privacybudgettemplates.createPrivacyBudgetTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePrivacyBudgetTemplateOutput, Privacybudgettemplates.CreatePrivacyBudgetTemplateError&gt;</code>, with `result.value` of type <code>[CreatePrivacyBudgetTemplateOutput](src/models/create-privacy-budget-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePrivacyBudgetTemplate(request: Privacybudgettemplates.DeletePrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Privacybudgettemplates.DeletePrivacyBudgetTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a privacy budget template for a specified collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.privacybudgettemplates.deletePrivacyBudgetTemplate({
    membershipIdentifier: "some example string",
    privacyBudgetTemplateIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Privacybudgettemplates.DeletePrivacyBudgetTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.privacybudgettemplates
  .deletePrivacyBudgetTemplate({
    membershipIdentifier: "some example string",
    privacyBudgetTemplateIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. The privacy budget template is deleted from the collaboration that this membership belongs to. Accepts a membership ID. |
| <code>privacyBudgetTemplateIdentifier</code> | <code>string</code> | A unique identifier for your privacy budget template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.privacybudgettemplates.deletePrivacyBudgetTemplate(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Privacybudgettemplates.DeletePrivacyBudgetTemplateError](src/resources/privacybudgettemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.privacybudgettemplates.deletePrivacyBudgetTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Privacybudgettemplates.DeletePrivacyBudgetTemplateError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCollaborationPrivacyBudgetTemplate(request: Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetCollaborationPrivacyBudgetTemplateOutput, Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about a specified privacy budget template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.privacybudgettemplates.getCollaborationPrivacyBudgetTemplate({
    collaborationIdentifier: "some example string",
    privacyBudgetTemplateIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetCollaborationPrivacyBudgetTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.privacybudgettemplates
  .getCollaborationPrivacyBudgetTemplate({
    collaborationIdentifier: "some example string",
    privacyBudgetTemplateIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCollaborationPrivacyBudgetTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for one of your collaborations. |
| <code>privacyBudgetTemplateIdentifier</code> | <code>string</code> | A unique identifier for one of your privacy budget templates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.privacybudgettemplates.getCollaborationPrivacyBudgetTemplate(request)`

- **OnSuccess**: <code>[GetCollaborationPrivacyBudgetTemplateOutput](src/models/get-collaboration-privacy-budget-template-output.ts)</code>
- **OnError**: throws <code>[Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError](src/resources/privacybudgettemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.privacybudgettemplates.getCollaborationPrivacyBudgetTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCollaborationPrivacyBudgetTemplateOutput, Privacybudgettemplates.GetCollaborationPrivacyBudgetTemplateError&gt;</code>, with `result.value` of type <code>[GetCollaborationPrivacyBudgetTemplateOutput](src/models/get-collaboration-privacy-budget-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPrivacyBudgetTemplate(request: Privacybudgettemplates.GetPrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise&lt;GetPrivacyBudgetTemplateOutput, Privacybudgettemplates.GetPrivacyBudgetTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details for a specified privacy budget template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.privacybudgettemplates.getPrivacyBudgetTemplate({
    membershipIdentifier: "some example string",
    privacyBudgetTemplateIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetPrivacyBudgetTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Privacybudgettemplates.GetPrivacyBudgetTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.privacybudgettemplates
  .getPrivacyBudgetTemplate({
    membershipIdentifier: "some example string",
    privacyBudgetTemplateIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPrivacyBudgetTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. The privacy budget template is retrieved from the collaboration that this membership belongs to. Accepts a membership ID. |
| <code>privacyBudgetTemplateIdentifier</code> | <code>string</code> | A unique identifier for your privacy budget template. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.privacybudgettemplates.getPrivacyBudgetTemplate(request)`

- **OnSuccess**: <code>[GetPrivacyBudgetTemplateOutput](src/models/get-privacy-budget-template-output.ts)</code>
- **OnError**: throws <code>[Privacybudgettemplates.GetPrivacyBudgetTemplateError](src/resources/privacybudgettemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.privacybudgettemplates.getPrivacyBudgetTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPrivacyBudgetTemplateOutput, Privacybudgettemplates.GetPrivacyBudgetTemplateError&gt;</code>, with `result.value` of type <code>[GetPrivacyBudgetTemplateOutput](src/models/get-privacy-budget-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCollaborationPrivacyBudgetTemplates(request: Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListCollaborationPrivacyBudgetTemplatesOutput, Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns an array that summarizes each privacy budget template in a specified collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.privacybudgettemplates.listCollaborationPrivacyBudgetTemplates({
    collaborationIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListCollaborationPrivacyBudgetTemplatesOutput
} catch (err) {
  // TODO: Handle 'err' of type Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.privacybudgettemplates
  .listCollaborationPrivacyBudgetTemplates({ collaborationIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCollaborationPrivacyBudgetTemplatesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>collaborationIdentifier</code> | <code>string</code> | A unique identifier for one of your collaborations. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.privacybudgettemplates.listCollaborationPrivacyBudgetTemplates(request)`

- **OnSuccess**: <code>[ListCollaborationPrivacyBudgetTemplatesOutput](src/models/list-collaboration-privacy-budget-templates-output.ts)</code>
- **OnError**: throws <code>[Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError](src/resources/privacybudgettemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.privacybudgettemplates.listCollaborationPrivacyBudgetTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCollaborationPrivacyBudgetTemplatesOutput, Privacybudgettemplates.ListCollaborationPrivacyBudgetTemplatesError&gt;</code>, with `result.value` of type <code>[ListCollaborationPrivacyBudgetTemplatesOutput](src/models/list-collaboration-privacy-budget-templates-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPrivacyBudgetTemplates(request: Privacybudgettemplates.ListPrivacyBudgetTemplatesRequest, options?: RequestOptions): ApiPromise&lt;ListPrivacyBudgetTemplatesOutput, Privacybudgettemplates.ListPrivacyBudgetTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about the privacy budget templates in a specified membership.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.privacybudgettemplates.listPrivacyBudgetTemplates({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListPrivacyBudgetTemplatesOutput
} catch (err) {
  // TODO: Handle 'err' of type Privacybudgettemplates.ListPrivacyBudgetTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.privacybudgettemplates
  .listPrivacyBudgetTemplates({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPrivacyBudgetTemplatesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. The privacy budget templates are retrieved from the collaboration that this membership belongs to. Accepts a membership ID. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.privacybudgettemplates.listPrivacyBudgetTemplates(request)`

- **OnSuccess**: <code>[ListPrivacyBudgetTemplatesOutput](src/models/list-privacy-budget-templates-output.ts)</code>
- **OnError**: throws <code>[Privacybudgettemplates.ListPrivacyBudgetTemplatesError](src/resources/privacybudgettemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.privacybudgettemplates.listPrivacyBudgetTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPrivacyBudgetTemplatesOutput, Privacybudgettemplates.ListPrivacyBudgetTemplatesError&gt;</code>, with `result.value` of type <code>[ListPrivacyBudgetTemplatesOutput](src/models/list-privacy-budget-templates-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePrivacyBudgetTemplate(request: Privacybudgettemplates.UpdatePrivacyBudgetTemplateRequest, options?: RequestOptions): ApiPromise&lt;UpdatePrivacyBudgetTemplateOutput, Privacybudgettemplates.UpdatePrivacyBudgetTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the privacy budget template for the specified collaboration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.privacybudgettemplates.updatePrivacyBudgetTemplate({
    membershipIdentifier: "some example string",
    privacyBudgetTemplateIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdatePrivacyBudgetTemplateOutput
} catch (err) {
  // TODO: Handle 'err' of type Privacybudgettemplates.UpdatePrivacyBudgetTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.privacybudgettemplates
  .updatePrivacyBudgetTemplate({
    membershipIdentifier: "some example string",
    privacyBudgetTemplateIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePrivacyBudgetTemplateOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for one of your memberships for a collaboration. The privacy budget template is updated in the collaboration that this membership belongs to. Accepts a membership ID. |
| <code>privacyBudgetTemplateIdentifier</code> | <code>string</code> | A unique identifier for your privacy budget template that you want to update. |
| <code>body?</code> | <code>[MembershipsPrivacybudgettemplatesRequestUpdatePrivacyBudgetTemplate](src/models/memberships-privacybudgettemplates-request-update-privacy-budget-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.privacybudgettemplates.updatePrivacyBudgetTemplate(request)`

- **OnSuccess**: <code>[UpdatePrivacyBudgetTemplateOutput](src/models/update-privacy-budget-template-output.ts)</code>
- **OnError**: throws <code>[Privacybudgettemplates.UpdatePrivacyBudgetTemplateError](src/resources/privacybudgettemplates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.privacybudgettemplates.updatePrivacyBudgetTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePrivacyBudgetTemplateOutput, Privacybudgettemplates.UpdatePrivacyBudgetTemplateError&gt;</code>, with `result.value` of type <code>[UpdatePrivacyBudgetTemplateOutput](src/models/update-privacy-budget-template-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProtectedQueries

> Source: [ProtectedQueries](src/resources/protected-queries.ts)

<details>
<summary><code>getProtectedQuery(request: ProtectedQueries.GetProtectedQueryRequest, options?: RequestOptions): ApiPromise&lt;GetProtectedQueryOutput, ProtectedQueries.GetProtectedQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns query processing metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.protectedQueries.getProtectedQuery({
    membershipIdentifier: "some example string",
    protectedQueryIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetProtectedQueryOutput
} catch (err) {
  // TODO: Handle 'err' of type ProtectedQueries.GetProtectedQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protectedQueries
  .getProtectedQuery({
    membershipIdentifier: "some example string",
    protectedQueryIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProtectedQueryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership in a protected query instance. |
| <code>protectedQueryIdentifier</code> | <code>string</code> | The identifier for a protected query instance. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protectedQueries.getProtectedQuery(request)`

- **OnSuccess**: <code>[GetProtectedQueryOutput](src/models/get-protected-query-output.ts)</code>
- **OnError**: throws <code>[ProtectedQueries.GetProtectedQueryError](src/resources/protected-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protectedQueries.getProtectedQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProtectedQueryOutput, ProtectedQueries.GetProtectedQueryError&gt;</code>, with `result.value` of type <code>[GetProtectedQueryOutput](src/models/get-protected-query-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProtectedQueries(request: ProtectedQueries.ListProtectedQueriesRequest, options?: RequestOptions): ApiPromise&lt;ListProtectedQueriesOutput, ProtectedQueries.ListProtectedQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists protected queries, sorted by the most recent query.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.protectedQueries.listProtectedQueries({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListProtectedQueriesOutput
} catch (err) {
  // TODO: Handle 'err' of type ProtectedQueries.ListProtectedQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protectedQueries
  .listProtectedQueries({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProtectedQueriesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for the membership in the collaboration. |
| <code>status?</code> | <code>string</code> | A filter on the status of the protected query. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protectedQueries.listProtectedQueries(request)`

- **OnSuccess**: <code>[ListProtectedQueriesOutput](src/models/list-protected-queries-output.ts)</code>
- **OnError**: throws <code>[ProtectedQueries.ListProtectedQueriesError](src/resources/protected-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protectedQueries.listProtectedQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProtectedQueriesOutput, ProtectedQueries.ListProtectedQueriesError&gt;</code>, with `result.value` of type <code>[ListProtectedQueriesOutput](src/models/list-protected-queries-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startProtectedQuery(request: ProtectedQueries.StartProtectedQueryRequest, options?: RequestOptions): ApiPromise&lt;StartProtectedQueryOutput, ProtectedQueries.StartProtectedQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a protected query that is started by Clean Rooms.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.protectedQueries.startProtectedQuery({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type StartProtectedQueryOutput
} catch (err) {
  // TODO: Handle 'err' of type ProtectedQueries.StartProtectedQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protectedQueries
  .startProtectedQuery({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartProtectedQueryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership to run this query against. Currently accepts a membership ID. |
| <code>body?</code> | <code>[MembershipsProtectedQueriesRequestStartProtectedQuery](src/models/memberships-protected-queries-request-start-protected-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protectedQueries.startProtectedQuery(request)`

- **OnSuccess**: <code>[StartProtectedQueryOutput](src/models/start-protected-query-output.ts)</code>
- **OnError**: throws <code>[ProtectedQueries.StartProtectedQueryError](src/resources/protected-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protectedQueries.startProtectedQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartProtectedQueryOutput, ProtectedQueries.StartProtectedQueryError&gt;</code>, with `result.value` of type <code>[StartProtectedQueryOutput](src/models/start-protected-query-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProtectedQuery(request: ProtectedQueries.UpdateProtectedQueryRequest, options?: RequestOptions): ApiPromise&lt;UpdateProtectedQueryOutput, ProtectedQueries.UpdateProtectedQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the processing of a currently running query.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.protectedQueries.updateProtectedQuery({
    membershipIdentifier: "some example string",
    protectedQueryIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateProtectedQueryOutput
} catch (err) {
  // TODO: Handle 'err' of type ProtectedQueries.UpdateProtectedQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protectedQueries
  .updateProtectedQuery({
    membershipIdentifier: "some example string",
    protectedQueryIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProtectedQueryOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a member of a protected query instance. |
| <code>protectedQueryIdentifier</code> | <code>string</code> | The identifier for a protected query instance. |
| <code>body?</code> | <code>[MembershipsProtectedQueriesRequest](src/models/memberships-protected-queries-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protectedQueries.updateProtectedQuery(request)`

- **OnSuccess**: <code>[UpdateProtectedQueryOutput](src/models/update-protected-query-output.ts)</code>
- **OnError**: throws <code>[ProtectedQueries.UpdateProtectedQueryError](src/resources/protected-queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protectedQueries.updateProtectedQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProtectedQueryOutput, ProtectedQueries.UpdateProtectedQueryError&gt;</code>, with `result.value` of type <code>[UpdateProtectedQueryOutput](src/models/update-protected-query-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Protectedjobs

> Source: [Protectedjobs](src/resources/protectedjobs.ts)

<details>
<summary><code>getProtectedJob(request: Protectedjobs.GetProtectedJobRequest, options?: RequestOptions): ApiPromise&lt;GetProtectedJobOutput, Protectedjobs.GetProtectedJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns job processing metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.protectedjobs.getProtectedJob({
    membershipIdentifier: "some example string",
    protectedJobIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetProtectedJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Protectedjobs.GetProtectedJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protectedjobs
  .getProtectedJob({
    membershipIdentifier: "some example string",
    protectedJobIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetProtectedJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a membership in a protected job instance. |
| <code>protectedJobIdentifier</code> | <code>string</code> | The identifier for the protected job instance. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protectedjobs.getProtectedJob(request)`

- **OnSuccess**: <code>[GetProtectedJobOutput](src/models/get-protected-job-output.ts)</code>
- **OnError**: throws <code>[Protectedjobs.GetProtectedJobError](src/resources/protectedjobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protectedjobs.getProtectedJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetProtectedJobOutput, Protectedjobs.GetProtectedJobError&gt;</code>, with `result.value` of type <code>[GetProtectedJobOutput](src/models/get-protected-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProtectedJobs(request: Protectedjobs.ListProtectedJobsRequest, options?: RequestOptions): ApiPromise&lt;ListProtectedJobsOutput, Protectedjobs.ListProtectedJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists protected jobs, sorted by most recent job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.protectedjobs.listProtectedJobs({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type ListProtectedJobsOutput
} catch (err) {
  // TODO: Handle 'err' of type Protectedjobs.ListProtectedJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protectedjobs
  .listProtectedJobs({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProtectedJobsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for the membership in the collaboration. |
| <code>status?</code> | <code>[StatusListProtectedJobs](src/models/status-list-protected-jobs.ts)</code> | A filter on the status of the protected job. |
| <code>nextToken?</code> | <code>string</code> | The pagination token that's used to fetch the next set of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that are returned for an API request call. The service chooses a default number if you don't set one. The service might return a `nextToken` even if the `maxResults` value has not been met. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protectedjobs.listProtectedJobs(request)`

- **OnSuccess**: <code>[ListProtectedJobsOutput](src/models/list-protected-jobs-output.ts)</code>
- **OnError**: throws <code>[Protectedjobs.ListProtectedJobsError](src/resources/protectedjobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protectedjobs.listProtectedJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProtectedJobsOutput, Protectedjobs.ListProtectedJobsError&gt;</code>, with `result.value` of type <code>[ListProtectedJobsOutput](src/models/list-protected-jobs-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startProtectedJob(request: Protectedjobs.StartProtectedJobRequest, options?: RequestOptions): ApiPromise&lt;StartProtectedJobOutput, Protectedjobs.StartProtectedJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a protected job that is started by Clean Rooms.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.protectedjobs.startProtectedJob({
    membershipIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type StartProtectedJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Protectedjobs.StartProtectedJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protectedjobs
  .startProtectedJob({ membershipIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartProtectedJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | A unique identifier for the membership to run this job against. Currently accepts a membership ID. |
| <code>body?</code> | <code>[MembershipsProtectedJobsRequestStartProtectedJob](src/models/memberships-protected-jobs-request-start-protected-job.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protectedjobs.startProtectedJob(request)`

- **OnSuccess**: <code>[StartProtectedJobOutput](src/models/start-protected-job-output.ts)</code>
- **OnError**: throws <code>[Protectedjobs.StartProtectedJobError](src/resources/protectedjobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protectedjobs.startProtectedJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartProtectedJobOutput, Protectedjobs.StartProtectedJobError&gt;</code>, with `result.value` of type <code>[StartProtectedJobOutput](src/models/start-protected-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProtectedJob(request: Protectedjobs.UpdateProtectedJobRequest, options?: RequestOptions): ApiPromise&lt;UpdateProtectedJobOutput, Protectedjobs.UpdateProtectedJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the processing of a currently running job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.protectedjobs.updateProtectedJob({
    membershipIdentifier: "some example string",
    protectedJobIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type UpdateProtectedJobOutput
} catch (err) {
  // TODO: Handle 'err' of type Protectedjobs.UpdateProtectedJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.protectedjobs
  .updateProtectedJob({
    membershipIdentifier: "some example string",
    protectedJobIdentifier: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateProtectedJobOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>membershipIdentifier</code> | <code>string</code> | The identifier for a member of a protected job instance. |
| <code>protectedJobIdentifier</code> | <code>string</code> | The identifier of the protected job to update. |
| <code>body?</code> | <code>[MembershipsProtectedJobsRequest](src/models/memberships-protected-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.protectedjobs.updateProtectedJob(request)`

- **OnSuccess**: <code>[UpdateProtectedJobOutput](src/models/update-protected-job-output.ts)</code>
- **OnError**: throws <code>[Protectedjobs.UpdateProtectedJobError](src/resources/protectedjobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.protectedjobs.updateProtectedJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateProtectedJobOutput, Protectedjobs.UpdateProtectedJobError&gt;</code>, with `result.value` of type <code>[UpdateProtectedJobOutput](src/models/update-protected-job-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceOutput, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the tags that have been added to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceOutput
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) associated with the resource you want to list tags on. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceOutput, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tags a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) associated with the resource you want to tag. |
| <code>body?</code> | <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag or list of tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from. |
| <code>tagKeys</code> | <code>string[]</code> | A list of key names of tags to be removed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCleanRoomsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

