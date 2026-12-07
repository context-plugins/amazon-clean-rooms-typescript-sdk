import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedJobDirectAnalysisConfigurationDetails = {
  /** The receiver account IDs. */
  receiverAccountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobDirectAnalysisConfigurationDetailsSchema: Schema<ProtectedJobDirectAnalysisConfigurationDetails> =
  s.object<ProtectedJobDirectAnalysisConfigurationDetails>(
    {
      receiverAccountIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
