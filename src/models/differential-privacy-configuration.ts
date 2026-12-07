import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  differentialPrivacyColumnSchema,
  type DifferentialPrivacyColumn,
} from "./differential-privacy-column.js";

export type DifferentialPrivacyConfiguration = {
  /**
   * The name of the column (such as user_id) that contains the unique identifier of your users
   * whose privacy you want to protect. If you want to turn on diﬀerential privacy for two or more
   * tables in a collaboration, you must conﬁgure the same column as the user identiﬁer column in
   * both analysis rules.
   */
  columns: DifferentialPrivacyColumn[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const differentialPrivacyConfigurationSchema: Schema<DifferentialPrivacyConfiguration> =
  s.object<DifferentialPrivacyConfiguration>(
    {
      columns: s.array(s.lazy(() => differentialPrivacyColumnSchema)),
    },
    { additionalProperties: s.json() },
  );
