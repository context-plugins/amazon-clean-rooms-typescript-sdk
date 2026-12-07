import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableComputeConfigurationSchema,
  type IntermediateTableComputeConfiguration,
} from "./intermediate-table-compute-configuration.js";

export type MembershipsIntermediateTablesPopulateRequest = {
  /** The runtime parameter values that override the defaults in the stored query. */
  parameters?: Record<string, string>;
  /** Exactly one member is set. */
  computeConfiguration?: IntermediateTableComputeConfiguration;
  /** The account ID of the member that pays for the analysis compute costs. */
  analysisPayerAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membershipsIntermediateTablesPopulateRequestSchema: Schema<MembershipsIntermediateTablesPopulateRequest> =
  s.object<MembershipsIntermediateTablesPopulateRequest>(
    {
      parameters: s.optional(s.record(s.string(), s.string())),
      computeConfiguration: s.optional(s.lazy(() => intermediateTableComputeConfigurationSchema)),
      analysisPayerAccountId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
