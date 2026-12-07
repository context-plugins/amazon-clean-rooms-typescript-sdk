import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeWorkerComputeConfigurationSchema,
  type TypeWorkerComputeConfiguration,
} from "./type-worker-compute-configuration.js";
import {
  workerComputeConfigurationPropertiesSchema,
  type WorkerComputeConfigurationProperties,
} from "./worker-compute-configuration-properties.js";

export type WorkerComputeConfiguration = {
  /** The worker compute configuration type. */
  type?: TypeWorkerComputeConfiguration;
  /**
   * The number of workers. SQL queries support a minimum value of 2 and a maximum value of 400.
   * PySpark jobs support a minimum value of 4 and a maximum value of 128.
   */
  number?: number;
  /** Exactly one member is set. */
  properties?: WorkerComputeConfigurationProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerComputeConfigurationSchema: Schema<WorkerComputeConfiguration> =
  s.object<WorkerComputeConfiguration>(
    {
      type: s.optional(s.lazy(() => typeWorkerComputeConfigurationSchema)),
      number: s.optional(s.int()),
      properties: s.optional(s.lazy(() => workerComputeConfigurationPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
