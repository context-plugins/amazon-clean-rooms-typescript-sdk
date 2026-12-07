import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of aggregation function that was run. */
export const AggregationType = {
  Avg: "AVG",
  Count: "COUNT",
  CountDistinct: "COUNT_DISTINCT",
  Sum: "SUM",
  Stddev: "STDDEV",
} as const;
export type AggregationType = (typeof AggregationType)[keyof typeof AggregationType] | (string & {});

export const aggregationTypeSchema: EnumSchema<AggregationType> = s.enumOf<AggregationType>(AggregationType);
