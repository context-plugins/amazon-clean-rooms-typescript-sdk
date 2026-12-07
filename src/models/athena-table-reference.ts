import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionSchema, type Region } from "./region.js";

export type AthenaTableReference = {
  /**
   * The Amazon Web Services Region where the Athena table is located. This parameter is required to
   * uniquely identify and access tables across different Regions.
   */
  region?: Region;
  /** The workgroup of the Athena table reference. */
  workGroup: string;
  /** The output location for the Athena table. */
  outputLocation?: string;
  /** The database name. */
  databaseName: string;
  /** The table reference. */
  tableName: string;
  /** The catalog name. */
  catalogName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const athenaTableReferenceSchema: Schema<AthenaTableReference> = s.object<AthenaTableReference>(
  {
    region: s.optional(s.lazy(() => regionSchema)),
    workGroup: s.string(),
    outputLocation: s.optional(s.string()),
    databaseName: s.string(),
    tableName: s.string(),
    catalogName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
