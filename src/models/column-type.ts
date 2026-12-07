import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the column, which determines how the synthetic data generation algorithm
 * processes and synthesizes values for this column.
 */
export const ColumnType = {
  Categorical: "CATEGORICAL",
  Numerical: "NUMERICAL",
} as const;
export type ColumnType = (typeof ColumnType)[keyof typeof ColumnType] | (string & {});

export const columnTypeSchema: EnumSchema<ColumnType> = s.enumOf<ColumnType>(ColumnType);
