import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationTypeSchema, type AggregationType } from "./aggregation-type.js";

export type DifferentialPrivacySensitivityParameters = {
  /** The type of aggregation function that was run. */
  aggregationType: AggregationType;
  /** The aggregation expression that was run. */
  aggregationExpression: string;
  /** The maximum number of rows contributed by a user in a SQL query. */
  userContributionLimit: number;
  /** The lower bound of the aggregation expression. */
  minColumnValue?: number;
  /** The upper bound of the aggregation expression. */
  maxColumnValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacySensitivityParametersSchema: Schema<DifferentialPrivacySensitivityParameters> =
  s.object<DifferentialPrivacySensitivityParameters>(
    {
      aggregationType: aggregationTypeSchema,
      aggregationExpression: s.string(),
      userContributionLimit: s.int(),
      minColumnValue: s.optional(s.float64()),
      maxColumnValue: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
