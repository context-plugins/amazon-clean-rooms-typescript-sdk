import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type ChildResource = {
  /** The unique identifier of the child resource. */
  resourceId?: string;
  /** The type of the child resource. @default "INTERMEDIATE_TABLE" */
  resourceType?: "INTERMEDIATE_TABLE";
  /** The name of the child resource. */
  resourceName: string;
  /** The Amazon Web Services account ID of the member who owns the child resource. */
  ownerAccountId: string;
  /** The current status of the child resource. */
  resourceStatus?: ResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const childResourceSchema: Schema<ChildResource> = s.object<ChildResource>(
  {
    resourceId: s.optional(s.string()),
    resourceType: s.defaulted(s.literal("INTERMEDIATE_TABLE"), "INTERMEDIATE_TABLE"),
    resourceName: s.string(),
    ownerAccountId: s.string(),
    resourceStatus: s.optional(s.lazy(() => resourceStatusSchema)),
  },
  { additionalProperties: s.json() },
);
