import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type ColumnLineageEntry = {
  /** The name of the column in the intermediate table. */
  column: string;
  /** The name of the column in the source table. */
  sourceColumn: string;
  /** The name of the source table. */
  sourceName: string;
  /** The unique identifier of the source table. */
  sourceId: string;
  /** The type of the source table. */
  sourceType: SourceType;
  /** The Amazon Web Services account ID of the owner of the source table. */
  sourceAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnLineageEntrySchema: Schema<ColumnLineageEntry> = s.object<ColumnLineageEntry>(
  {
    column: s.string(),
    sourceColumn: s.string(),
    sourceName: s.string(),
    sourceId: s.string(),
    sourceType: sourceTypeSchema,
    sourceAccountId: s.string(),
  },
  { additionalProperties: s.json() },
);
