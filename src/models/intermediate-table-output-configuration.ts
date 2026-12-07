import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IntermediateTableOutputConfiguration = {
  /** The unique identifier of the intermediate table. */
  id: string;
  /** The Amazon Resource Name (ARN) of the intermediate table. */
  arn: string;
  /** The name of the intermediate table. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableOutputConfigurationSchema: Schema<IntermediateTableOutputConfiguration> =
  s.object<IntermediateTableOutputConfiguration>(
    {
      id: s.string(),
      arn: s.string(),
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
