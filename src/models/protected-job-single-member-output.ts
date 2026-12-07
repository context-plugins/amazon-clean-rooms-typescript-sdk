import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProtectedJobSingleMemberOutput = {
  /**
   * The Amazon Web Services account ID of the member in the collaboration who can receive results
   * from analyses.
   */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobSingleMemberOutputSchema: Schema<ProtectedJobSingleMemberOutput> =
  s.object<ProtectedJobSingleMemberOutput>(
    {
      accountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
