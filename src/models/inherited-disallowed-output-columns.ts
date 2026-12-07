import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnLineageEntrySchema, type ColumnLineageEntry } from "./column-lineage-entry.js";

export type InheritedDisallowedOutputColumns = {
  /**
   * The list of column names that are disallowed from appearing in query output, inherited from
   * parent tables.
   */
  value: string[];
  /**
   * The lineage information that traces each disallowed output column back to its source in a
   * parent table.
   */
  columnLineage: ColumnLineageEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inheritedDisallowedOutputColumnsSchema: Schema<InheritedDisallowedOutputColumns> =
  s.object<InheritedDisallowedOutputColumns>(
    {
      value: s.array(s.string()),
      columnLineage: s.array(s.lazy(() => columnLineageEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
