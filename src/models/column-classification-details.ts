import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  syntheticDataColumnPropertiesSchema,
  type SyntheticDataColumnProperties,
} from "./synthetic-data-column-properties.js";

export type ColumnClassificationDetails = {
  /**
   * A mapping that defines the classification of data columns for synthetic data generation and
   * specifies how each column should be handled during the privacy-preserving data synthesis
   * process.
   */
  columnMapping: SyntheticDataColumnProperties[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnClassificationDetailsSchema: Schema<ColumnClassificationDetails> =
  s.object<ColumnClassificationDetails>(
    {
      columnMapping: s.array(s.lazy(() => syntheticDataColumnPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
