import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedQueryMemberOutputConfiguration = {
  /** The unique identifier for the account. */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryMemberOutputConfigurationSchema: Schema<ProtectedQueryMemberOutputConfiguration> =
  s.object<ProtectedQueryMemberOutputConfiguration>(
    {
      accountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
