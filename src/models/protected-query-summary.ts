import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableOutputConfigurationSchema,
  type IntermediateTableOutputConfiguration,
} from "./intermediate-table-output-configuration.js";
import { receiverConfigurationSchema, type ReceiverConfiguration } from "./receiver-configuration.js";

export type ProtectedQuerySummary = {
  /** The unique ID of the protected query. */
  id: string;
  /** The unique ID for the membership that initiated the protected query. */
  membershipId: string;
  /** The unique ARN for the membership that initiated the protected query. */
  membershipArn: string;
  /** The time the protected query was created. */
  createTime: string;
  /** The status of the protected query. */
  status: string;
  /** The receiver configuration. */
  receiverConfigurations: ReceiverConfiguration[];
  /** The account ID of the member that pays for the query compute costs. */
  queryComputePayerAccountId?: string;
  intermediateTableConfiguration?: IntermediateTableOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQuerySummarySchema: Schema<ProtectedQuerySummary> = s.object<ProtectedQuerySummary>(
  {
    id: s.string(),
    membershipId: s.string(),
    membershipArn: s.string(),
    createTime: s.string(),
    status: s.string(),
    receiverConfigurations: s.array(s.lazy(() => receiverConfigurationSchema)),
    queryComputePayerAccountId: s.optional(s.string()),
    intermediateTableConfiguration: s.optional(s.lazy(() => intermediateTableOutputConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
