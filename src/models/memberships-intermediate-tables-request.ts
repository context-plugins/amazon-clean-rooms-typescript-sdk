import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  populationAnalysisConfigurationSchema,
  type PopulationAnalysisConfiguration,
} from "./population-analysis-configuration.js";

export type MembershipsIntermediateTablesRequest = {
  /** The display name for the intermediate table. */
  name: string;
  /** A description of the intermediate table. */
  description?: string;
  /** Exactly one member is set. */
  populationAnalysisConfiguration: PopulationAnalysisConfiguration;
  /**
   * The Amazon Resource Name (ARN) of the customer-managed KMS key used to encrypt the intermediate
   * table data.
   */
  kmsKeyArn?: string;
  /** The number of days to retain populated data versions. */
  retentionInDays?: number;
  /**
   * An optional label that you can assign to a resource when you create it. Each tag consists of a
   * key and an optional value, both of which you define. When you use tagging, you can also use
   * tag-based access control in IAM policies to control access to this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIntermediateTablesRequestSchema: Schema<MembershipsIntermediateTablesRequest> =
  s.object<MembershipsIntermediateTablesRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      populationAnalysisConfiguration: populationAnalysisConfigurationSchema,
      kmsKeyArn: s.optional(s.string()),
      retentionInDays: s.optional(s.int()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
