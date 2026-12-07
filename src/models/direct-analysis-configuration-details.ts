import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectAnalysisConfigurationDetails = {
  /** The account IDs for the member who received the results of a protected query. */
  receiverAccountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directAnalysisConfigurationDetailsSchema: Schema<DirectAnalysisConfigurationDetails> =
  s.object<DirectAnalysisConfigurationDetails>(
    {
      receiverAccountIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
