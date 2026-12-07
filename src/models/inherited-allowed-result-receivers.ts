import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inheritedAllowedResultReceiversSourceSchema,
  type InheritedAllowedResultReceiversSource,
} from "./inherited-allowed-result-receivers-source.js";

export type InheritedAllowedResultReceivers = {
  /**
   * The effective list of Amazon Web Services account IDs allowed to receive results, inherited
   * from parent tables.
   */
  value: string[];
  /** The list of parent tables that contribute to this inherited constraint. */
  sources: InheritedAllowedResultReceiversSource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inheritedAllowedResultReceiversSchema: Schema<InheritedAllowedResultReceivers> =
  s.object<InheritedAllowedResultReceivers>(
    {
      value: s.array(s.string()),
      sources: s.array(s.lazy(() => inheritedAllowedResultReceiversSourceSchema)),
    },
    { additionalProperties: s.json() },
  );
