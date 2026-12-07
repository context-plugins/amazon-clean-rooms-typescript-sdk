import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusIntermediateTableVersionSummarySchema,
  type StatusIntermediateTableVersionSummary,
} from "./status-intermediate-table-version-summary.js";

export type IntermediateTableVersionSummary = {
  /** The unique identifier of the version. */
  versionId: string;
  /** The unique identifier of the intermediate table that this version belongs to. */
  tableId: string;
  /** The time the version was created. */
  createTime: string;
  /** The identifier of the protected query that created this version. */
  analysisId: string;
  /** The status of the version. */
  status: StatusIntermediateTableVersionSummary;
  /** The type of analysis that created this version. @default "QUERY" */
  analysisType?: "QUERY";
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt this version's data. */
  kmsKeyArn?: string;
  /** The time when this version expires based on the retention period. */
  expirationTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableVersionSummarySchema: Schema<IntermediateTableVersionSummary> =
  s.object<IntermediateTableVersionSummary>(
    {
      versionId: s.string(),
      tableId: s.string(),
      createTime: s.string(),
      analysisId: s.string(),
      status: statusIntermediateTableVersionSummarySchema,
      analysisType: s.defaulted(s.literal("QUERY"), "QUERY"),
      kmsKeyArn: s.optional(s.string()),
      expirationTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
