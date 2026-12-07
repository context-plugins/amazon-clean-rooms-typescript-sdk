import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedQueryS3OutputSchema, type ProtectedQueryS3Output } from "./protected-query-s3-output.js";
import {
  protectedQuerySingleMemberOutputSchema,
  type ProtectedQuerySingleMemberOutput,
} from "./protected-query-single-member-output.js";

export type ProtectedQueryDistributeOutput = {
  s3?: ProtectedQueryS3Output;
  /**
   * Contains the output results for each member location specified in the distribute output
   * configuration. Each entry provides details about the result distribution to a specific
   * collaboration member.
   */
  memberList?: ProtectedQuerySingleMemberOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryDistributeOutputSchema: Schema<ProtectedQueryDistributeOutput> =
  s.object<ProtectedQueryDistributeOutput>(
    {
      s3: s.optional(s.lazy(() => protectedQueryS3OutputSchema)),
      memberList: s.optional(s.array(s.lazy(() => protectedQuerySingleMemberOutputSchema))),
    },
    { additionalProperties: s.json() },
  );
