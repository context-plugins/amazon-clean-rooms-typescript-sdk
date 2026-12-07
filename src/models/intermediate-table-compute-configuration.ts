import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  workerComputeConfigurationSchema,
  type WorkerComputeConfiguration,
} from "./worker-compute-configuration.js";

/** Exactly one member is set. */
export type IntermediateTableComputeConfiguration = {
  queryComputeConfiguration?: WorkerComputeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intermediateTableComputeConfigurationSchema: Schema<IntermediateTableComputeConfiguration> =
  s.object<IntermediateTableComputeConfiguration>(
    {
      queryComputeConfiguration: s.optional(s.lazy(() => workerComputeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
