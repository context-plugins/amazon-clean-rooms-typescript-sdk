import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inheritedAdditionalAnalysesSchema,
  type InheritedAdditionalAnalyses,
} from "./inherited-additional-analyses.js";
import {
  inheritedAllowedAdditionalAnalysesSchema,
  type InheritedAllowedAdditionalAnalyses,
} from "./inherited-allowed-additional-analyses.js";
import {
  inheritedAllowedResultReceiversSchema,
  type InheritedAllowedResultReceivers,
} from "./inherited-allowed-result-receivers.js";
import {
  inheritedDisallowedOutputColumnsSchema,
  type InheritedDisallowedOutputColumns,
} from "./inherited-disallowed-output-columns.js";

export type IntermediateTableInheritedConstraints = {
  additionalAnalyses?: InheritedAdditionalAnalyses;
  allowedAdditionalAnalyses?: InheritedAllowedAdditionalAnalyses;
  allowedResultReceivers?: InheritedAllowedResultReceivers;
  disallowedOutputColumns?: InheritedDisallowedOutputColumns;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableInheritedConstraintsSchema: Schema<IntermediateTableInheritedConstraints> =
  s.object<IntermediateTableInheritedConstraints>(
    {
      additionalAnalyses: s.optional(s.lazy(() => inheritedAdditionalAnalysesSchema)),
      allowedAdditionalAnalyses: s.optional(s.lazy(() => inheritedAllowedAdditionalAnalysesSchema)),
      allowedResultReceivers: s.optional(s.lazy(() => inheritedAllowedResultReceiversSchema)),
      disallowedOutputColumns: s.optional(s.lazy(() => inheritedDisallowedOutputColumnsSchema)),
    },
    { additionalProperties: s.json() },
  );
