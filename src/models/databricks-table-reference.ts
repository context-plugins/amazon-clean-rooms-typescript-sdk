import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  databricksConnectionTypeSchema,
  type DatabricksConnectionType,
} from "./databricks-connection-type.js";

export type DatabricksTableReference = {
  /** Name of the Schema within Databricks. */
  schemaName: string;
  /** Name of the Table within Databricks. */
  tableName: string;
  /** URL for the Databricks Workspace. */
  workspaceUrl: string;
  /** Exactly one member is set. */
  connectionType: DatabricksConnectionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databricksTableReferenceSchema: Schema<DatabricksTableReference> =
  s.object<DatabricksTableReference>(
    {
      schemaName: s.string(),
      tableName: s.string(),
      workspaceUrl: s.string(),
      connectionType: databricksConnectionTypeSchema,
    },
    { additionalProperties: s.json() },
  );
