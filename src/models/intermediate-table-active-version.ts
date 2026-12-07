import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableInheritedConstraintsSchema,
  type IntermediateTableInheritedConstraints,
} from "./intermediate-table-inherited-constraints.js";

export type IntermediateTableActiveVersion = {
  /** The unique identifier of the active version. */
  versionId: string;
  /** The identifier of the protected query that created this version. */
  analysisId: string;
  /** The type of analysis that created this version. @default "QUERY" */
  analysisType?: "QUERY";
  /** The Amazon Resource Name (ARN) of the KMS key used to encrypt this version's data. */
  kmsKeyArn?: string;
  /** The runtime parameters that were used when populating this version. */
  parameters?: Record<string, string>;
  inheritedConstraints: IntermediateTableInheritedConstraints;
  /** The time when this version expires based on the retention period. */
  expirationTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableActiveVersionSchema: Schema<IntermediateTableActiveVersion> =
  s.object<IntermediateTableActiveVersion>(
    {
      versionId: s.string(),
      analysisId: s.string(),
      analysisType: s.defaulted(s.literal("QUERY"), "QUERY"),
      kmsKeyArn: s.optional(s.string()),
      parameters: s.optional(s.record(s.string(), s.string())),
      inheritedConstraints: intermediateTableInheritedConstraintsSchema,
      expirationTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
