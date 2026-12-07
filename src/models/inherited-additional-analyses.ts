import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inheritedAdditionalAnalysesSourceSchema,
  type InheritedAdditionalAnalysesSource,
} from "./inherited-additional-analyses-source.js";
import { valueSchema, type Value } from "./value.js";

export type InheritedAdditionalAnalyses = {
  /** The effective additional analyses setting inherited from parent tables. */
  value: Value;
  /** The list of parent tables that contribute to this inherited constraint. */
  sources: InheritedAdditionalAnalysesSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inheritedAdditionalAnalysesSchema: Schema<InheritedAdditionalAnalyses> =
  s.object<InheritedAdditionalAnalyses>(
    {
      value: valueSchema,
      sources: s.array(s.lazy(() => inheritedAdditionalAnalysesSourceSchema)),
    },
    { additionalProperties: s.json() },
  );
