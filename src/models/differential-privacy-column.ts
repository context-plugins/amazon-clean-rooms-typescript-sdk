import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DifferentialPrivacyColumn = {
  /**
   * The name of the column, such as user_id, that contains the unique identifier of your users,
   * whose privacy you want to protect. If you want to turn on differential privacy for two or more
   * tables in a collaboration, you must configure the same column as the user identifier column in
   * both analysis rules.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyColumnSchema: Schema<DifferentialPrivacyColumn> =
  s.object<DifferentialPrivacyColumn>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
