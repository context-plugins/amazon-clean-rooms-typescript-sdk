import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantHillsySchema, type TypeVariantHillsy } from "./type-variant-hillsy.js";
import {
  valueInheritedAdditionalAnalysesSourceSchema,
  type ValueInheritedAdditionalAnalysesSource,
} from "./value-inherited-additional-analyses-source.js";

export type InheritedAdditionalAnalysesSource = {
  /** The name of the parent table. */
  name: string;
  /** The unique identifier of the parent table. */
  id: string;
  /** The type of the parent table. */
  type: TypeVariantHillsy;
  /** The additional analyses setting defined on the parent table. */
  value: ValueInheritedAdditionalAnalysesSource;
  /** The Amazon Web Services account ID of the member who owns the parent table. */
  sourceAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inheritedAdditionalAnalysesSourceSchema: Schema<InheritedAdditionalAnalysesSource> =
  s.object<InheritedAdditionalAnalysesSource>(
    {
      name: s.string(),
      id: s.string(),
      type: typeVariantHillsySchema,
      value: valueInheritedAdditionalAnalysesSourceSchema,
      sourceAccountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
