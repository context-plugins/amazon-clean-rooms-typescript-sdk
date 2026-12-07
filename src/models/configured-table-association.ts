import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  analysisRuleTypeVariantUrhsjbSchema,
  type AnalysisRuleTypeVariantUrhsjb,
} from "./analysis-rule-type-variant-urhsjb.js";
import { childResourceSchema, type ChildResource } from "./child-resource.js";

export type ConfiguredTableAssociation = {
  /** The unique ARN for the configured table association. */
  arn: string;
  /** The unique ID for the configured table association. */
  id: string;
  /** The unique ID for the configured table that the association refers to. */
  configuredTableId: string;
  /** The unique ARN for the configured table that the association refers to. */
  configuredTableArn: string;
  /** The unique ID for the membership this configured table association belongs to. */
  membershipId: string;
  /** The unique ARN for the membership this configured table association belongs to. */
  membershipArn: string;
  /** The service will assume this role to access catalog metadata and query the table. */
  roleArn: string;
  /**
   * The name of the configured table association, in lowercase. The table is identified by this
   * name when running protected queries against the underlying data.
   */
  name: string;
  /** A description of the configured table association. */
  description?: string;
  /** The analysis rule types for the configured table association. */
  analysisRuleTypes?: AnalysisRuleTypeVariantUrhsjb[];
  /** The time the configured table association was created. */
  createTime: string;
  /** The time the configured table association was last updated. */
  updateTime: string;
  /** The child resources that depend on this configured table association. */
  childResources?: ChildResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configuredTableAssociationSchema: Schema<ConfiguredTableAssociation> =
  s.object<ConfiguredTableAssociation>(
    {
      arn: s.string(),
      id: s.string(),
      configuredTableId: s.string(),
      configuredTableArn: s.string(),
      membershipId: s.string(),
      membershipArn: s.string(),
      roleArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      analysisRuleTypes: s.optional(s.array(s.lazy(() => analysisRuleTypeVariantUrhsjbSchema))),
      createTime: s.string(),
      updateTime: s.string(),
      childResources: s.optional(s.array(s.lazy(() => childResourceSchema))),
    },
    { additionalProperties: s.json() },
  );
