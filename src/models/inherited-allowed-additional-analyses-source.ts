import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantHillsySchema, type TypeVariantHillsy } from "./type-variant-hillsy.js";

export type InheritedAllowedAdditionalAnalysesSource = {
  /** The name of the parent table. */
  name: string;
  /** The unique identifier of the parent table. */
  id: string;
  /** The type of the parent table. */
  type: TypeVariantHillsy;
  /** The allowed additional analyses defined on the parent table. */
  value: string[];
  /** The Amazon Web Services account ID of the member who owns the parent table. */
  sourceAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inheritedAllowedAdditionalAnalysesSourceSchema: Schema<InheritedAllowedAdditionalAnalysesSource> =
  s.object<InheritedAllowedAdditionalAnalysesSource>(
    {
      name: s.string(),
      id: s.string(),
      type: typeVariantHillsySchema,
      value: s.array(s.string()),
      sourceAccountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
