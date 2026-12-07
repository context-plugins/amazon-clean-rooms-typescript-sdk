import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  regionGlueTableReferenceSchema,
  type RegionGlueTableReference,
} from "./region-glue-table-reference.js";

export type GlueTableReference = {
  /**
   * The Amazon Web Services Region where the Glue table is located. This parameter is required to
   * uniquely identify and access tables across different Regions.
   */
  region?: RegionGlueTableReference;
  /** The name of the Glue table. */
  tableName: string;
  /** The name of the database the Glue table belongs to. */
  databaseName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const glueTableReferenceSchema: Schema<GlueTableReference> = s.object<GlueTableReference>(
  {
    region: s.optional(s.lazy(() => regionGlueTableReferenceSchema)),
    tableName: s.string(),
    databaseName: s.string(),
  },
  { additionalProperties: s.json() },
);
