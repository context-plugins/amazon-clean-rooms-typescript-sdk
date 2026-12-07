import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsCleanRoomsServiceProtectedjobsApiSchema,
  type TypeAwsCleanRoomsServiceProtectedjobsApi,
} from "./type-aws-clean-rooms-service-protectedjobs-api.js";
import {
  workerComputeConfigurationPropertiesSchema,
  type WorkerComputeConfigurationProperties,
} from "./worker-compute-configuration-properties.js";

export type ProtectedJobWorkerComputeConfiguration = {
  /** The worker compute configuration type. */
  type: TypeAwsCleanRoomsServiceProtectedjobsApi;
  /** The number of workers for a PySpark job. */
  number: number;
  /** Exactly one member is set. */
  properties?: WorkerComputeConfigurationProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobWorkerComputeConfigurationSchema: Schema<ProtectedJobWorkerComputeConfiguration> =
  s.object<ProtectedJobWorkerComputeConfiguration>(
    {
      type: typeAwsCleanRoomsServiceProtectedjobsApiSchema,
      number: s.int(),
      properties: s.optional(s.lazy(() => workerComputeConfigurationPropertiesSchema)),
    },
    { additionalProperties: s.json() },
  );
