import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedQuerySingleMemberOutput = {
  /**
   * The Amazon Web Services account ID of the member in the collaboration who can receive results
   * for the query.
   */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQuerySingleMemberOutputSchema: Schema<ProtectedQuerySingleMemberOutput> =
  s.object<ProtectedQuerySingleMemberOutput>(
    {
      accountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
