import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  intermediateTableOutputConfigurationSchema,
  type IntermediateTableOutputConfiguration,
} from "./intermediate-table-output-configuration.js";
import {
  protectedQueryDistributeOutputConfigurationSchema,
  type ProtectedQueryDistributeOutputConfiguration,
} from "./protected-query-distribute-output-configuration.js";
import {
  protectedQueryMemberOutputConfigurationSchema,
  type ProtectedQueryMemberOutputConfiguration,
} from "./protected-query-member-output-configuration.js";
import {
  protectedQueryS3OutputConfigurationSchema,
  type ProtectedQueryS3OutputConfiguration,
} from "./protected-query-s3-output-configuration.js";

/** Exactly one member is set. */
export type ProtectedQueryOutputConfiguration = {
  s3?: ProtectedQueryS3OutputConfiguration;
  member?: ProtectedQueryMemberOutputConfiguration;
  distribute?: ProtectedQueryDistributeOutputConfiguration;
  intermediateTable?: IntermediateTableOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryOutputConfigurationSchema: Schema<ProtectedQueryOutputConfiguration> =
  s.object<ProtectedQueryOutputConfiguration>(
    {
      s3: s.optional(s.lazy(() => protectedQueryS3OutputConfigurationSchema)),
      member: s.optional(s.lazy(() => protectedQueryMemberOutputConfigurationSchema)),
      distribute: s.optional(s.lazy(() => protectedQueryDistributeOutputConfigurationSchema)),
      intermediateTable: s.optional(s.lazy(() => intermediateTableOutputConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
