import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputColumnThreshold = {
  /**
   * The name of the output column that the override applies to. You can specify each column only
   * once.
   */
  outputColumnName: string;
  /**
   * The minimum number of distinct identities that each query output group must represent for this
   * column. Specify 0 to exempt the column from the threshold, or a value of 2 or greater to
   * enforce a threshold.
   */
  minimumIdentityCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputColumnThresholdSchema: Schema<OutputColumnThreshold> = s.object<OutputColumnThreshold>(
  {
    outputColumnName: s.string(),
    minimumIdentityCount: s.int(),
  },
  { additionalProperties: s.json() },
);
