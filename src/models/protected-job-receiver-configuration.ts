import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobConfigurationDetailsSchema,
  type ProtectedJobConfigurationDetails,
} from "./protected-job-configuration-details.js";

export type ProtectedJobReceiverConfiguration = {
  /** The analysis type for the protected job receiver configuration. @default "DIRECT_ANALYSIS" */
  analysisType?: "DIRECT_ANALYSIS";
  /** Exactly one member is set. */
  configurationDetails?: ProtectedJobConfigurationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobReceiverConfigurationSchema: Schema<ProtectedJobReceiverConfiguration> =
  s.object<ProtectedJobReceiverConfiguration>(
    {
      analysisType: s.defaulted(s.literal("DIRECT_ANALYSIS"), "DIRECT_ANALYSIS"),
      configurationDetails: s.optional(s.lazy(() => protectedJobConfigurationDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
