import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type WorkerComputeConfigurationProperties = {
  /**
   * The Spark configuration properties for SQL and PySpark workloads. This map contains key-value
   * pairs that configure Apache Spark settings to optimize performance for your data processing
   * jobs. You can specify up to 50 Spark properties, with each key being 1-200 characters and each
   * value being 0-500 characters. These properties allow you to adjust compute capacity for large
   * datasets and complex workloads.
   */
  spark?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workerComputeConfigurationPropertiesSchema: Schema<WorkerComputeConfigurationProperties> =
  s.object<WorkerComputeConfigurationProperties>(
    {
      spark: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
