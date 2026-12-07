import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inheritedAllowedAdditionalAnalysesSourceSchema,
  type InheritedAllowedAdditionalAnalysesSource,
} from "./inherited-allowed-additional-analyses-source.js";

export type InheritedAllowedAdditionalAnalyses = {
  /** The effective list of allowed additional analyses inherited from parent tables. */
  value: string[];
  /** The list of parent tables that contribute to this inherited constraint. */
  sources: InheritedAllowedAdditionalAnalysesSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inheritedAllowedAdditionalAnalysesSchema: Schema<InheritedAllowedAdditionalAnalyses> =
  s.object<InheritedAllowedAdditionalAnalyses>(
    {
      value: s.array(s.string()),
      sources: s.array(s.lazy(() => inheritedAllowedAdditionalAnalysesSourceSchema)),
    },
    { additionalProperties: s.json() },
  );
