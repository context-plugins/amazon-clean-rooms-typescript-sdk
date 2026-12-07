import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdNamespaceAssociationInputReferenceConfig = {
  /**
   * The Amazon Resource Name (ARN) of the Entity Resolution resource that is being associated to
   * the collaboration. Valid resource ARNs are from the ID namespaces that you own.
   */
  inputReferenceArn: string;
  /**
   * When TRUE, Clean Rooms manages permissions for the ID namespace association resource. When
   * FALSE, the resource owner manages permissions for the ID namespace association resource.
   */
  manageResourcePolicies: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const idNamespaceAssociationInputReferenceConfigSchema: Schema<IdNamespaceAssociationInputReferenceConfig> =
  s.object<IdNamespaceAssociationInputReferenceConfig>(
    {
      inputReferenceArn: s.string(),
      manageResourcePolicies: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
