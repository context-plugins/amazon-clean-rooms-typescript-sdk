import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedQuerySqlParameters = {
  /** The query string to be submitted. */
  queryString?: string;
  /**
   * The Amazon Resource Name (ARN) associated with the analysis template within a collaboration.
   */
  analysisTemplateArn?: string;
  /** The protected query SQL parameters. */
  parameters?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQuerySqlParametersSchema: Schema<ProtectedQuerySqlParameters> =
  s.object<ProtectedQuerySqlParameters>(
    {
      queryString: s.optional(s.string()),
      analysisTemplateArn: s.optional(s.string()),
      parameters: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
