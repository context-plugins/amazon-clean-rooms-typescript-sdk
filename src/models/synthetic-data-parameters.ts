import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mlSyntheticDataParametersSchema,
  type MlSyntheticDataParameters,
} from "./ml-synthetic-data-parameters.js";

/** Exactly one member is set. */
export type SyntheticDataParameters = {
  mlSyntheticDataParameters?: MlSyntheticDataParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syntheticDataParametersSchema: Schema<SyntheticDataParameters> =
  s.object<SyntheticDataParameters>(
    {
      mlSyntheticDataParameters: s.optional(s.lazy(() => mlSyntheticDataParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
