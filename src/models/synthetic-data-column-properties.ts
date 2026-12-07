import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnTypeSchema, type ColumnType } from "./column-type.js";

export type SyntheticDataColumnProperties = {
  /** The name of the data column as it appears in the dataset. */
  columnName: string;
  /**
   * The data type of the column, which determines how the synthetic data generation algorithm
   * processes and synthesizes values for this column.
   */
  columnType: ColumnType;
  /**
   * Indicates if this column contains predictive values that should be treated as target variables
   * in machine learning models. This affects how the synthetic data generation preserves
   * statistical relationships.
   */
  isPredictiveValue: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syntheticDataColumnPropertiesSchema: Schema<SyntheticDataColumnProperties> =
  s.object<SyntheticDataColumnProperties>(
    {
      columnName: s.string(),
      columnType: columnTypeSchema,
      isPredictiveValue: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
