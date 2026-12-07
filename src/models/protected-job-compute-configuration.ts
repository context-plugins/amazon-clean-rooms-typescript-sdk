import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedJobWorkerComputeConfigurationSchema,
  type ProtectedJobWorkerComputeConfiguration,
} from "./protected-job-worker-compute-configuration.js";

/** Exactly one member is set. */
export type ProtectedJobComputeConfiguration = {
  worker?: ProtectedJobWorkerComputeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobComputeConfigurationSchema: Schema<ProtectedJobComputeConfiguration> =
  s.object<ProtectedJobComputeConfiguration>(
    {
      worker: s.optional(s.lazy(() => protectedJobWorkerComputeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
