import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisRuleTypeVariantUrhsjbSchema,
  type AnalysisRuleTypeVariantUrhsjb,
} from "./analysis-rule-type-variant-urhsjb.js";

export type ConfiguredTableAssociationSummary = {
  /** The unique configured table ID that this configured table association refers to. */
  configuredTableId: string;
  /** The unique ID for the membership that the configured table association belongs to. */
  membershipId: string;
  /** The unique ARN for the membership that the configured table association belongs to. */
  membershipArn: string;
  /**
   * The name of the configured table association. The table is identified by this name when running
   * Protected Queries against the underlying data.
   */
  name: string;
  /** The time the configured table association was created. */
  createTime: string;
  /** The time the configured table association was last updated. */
  updateTime: string;
  /** The unique ID for the configured table association. */
  id: string;
  /** The unique ARN for the configured table association. */
  arn: string;
  /**
   * The analysis rule types that are associated with the configured table associations in this
   * summary.
   */
  analysisRuleTypes?: AnalysisRuleTypeVariantUrhsjb[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAssociationSummarySchema: Schema<ConfiguredTableAssociationSummary> =
  s.object<ConfiguredTableAssociationSummary>(
    {
      configuredTableId: s.string(),
      membershipId: s.string(),
      membershipArn: s.string(),
      name: s.string(),
      createTime: s.string(),
      updateTime: s.string(),
      id: s.string(),
      arn: s.string(),
      analysisRuleTypes: s.optional(s.array(s.lazy(() => analysisRuleTypeVariantUrhsjbSchema))),
    },
    { additionalProperties: s.json() },
  );
