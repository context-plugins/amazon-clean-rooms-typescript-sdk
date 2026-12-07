import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdMappingTableInputReferenceConfig = {
  /**
   * The Amazon Resource Name (ARN) of the referenced resource in Entity Resolution. Valid values
   * are ID mapping workflow ARNs.
   */
  inputReferenceArn: string;
  /**
   * When TRUE, Clean Rooms manages permissions for the ID mapping table resource. When FALSE, the
   * resource owner manages permissions for the ID mapping table resource.
   */
  manageResourcePolicies: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idMappingTableInputReferenceConfigSchema: Schema<IdMappingTableInputReferenceConfig> =
  s.object<IdMappingTableInputReferenceConfig>(
    {
      inputReferenceArn: s.string(),
      manageResourcePolicies: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
