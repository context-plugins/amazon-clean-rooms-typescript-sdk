import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  columnClassificationDetailsSchema,
  type ColumnClassificationDetails,
} from "./column-classification-details.js";

export type MlSyntheticDataParameters = {
  /**
   * The epsilon value for differential privacy when generating synthetic data. Lower values provide
   * stronger privacy guarantees but may reduce data utility.
   */
  epsilon: number;
  /**
   * The maximum acceptable score for membership inference attack vulnerability. Synthetic data
   * generation fails if the score for the resulting data exceeds this threshold.
   */
  maxMembershipInferenceAttackScore: number;
  columnClassification: ColumnClassificationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mlSyntheticDataParametersSchema: Schema<MlSyntheticDataParameters> =
  s.object<MlSyntheticDataParameters>(
    {
      epsilon: s.float64(),
      maxMembershipInferenceAttackScore: s.float64(),
      columnClassification: columnClassificationDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
