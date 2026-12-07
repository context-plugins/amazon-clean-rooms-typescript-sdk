import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobDirectAnalysisConfigurationDetailsSchema,
  type ProtectedJobDirectAnalysisConfigurationDetails,
} from "./protected-job-direct-analysis-configuration-details.js";

/** Exactly one member is set. */
export type ProtectedJobConfigurationDetails = {
  directAnalysisConfigurationDetails?: ProtectedJobDirectAnalysisConfigurationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobConfigurationDetailsSchema: Schema<ProtectedJobConfigurationDetails> =
  s.object<ProtectedJobConfigurationDetails>(
    {
      directAnalysisConfigurationDetails: s.optional(
        s.lazy(() => protectedJobDirectAnalysisConfigurationDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
