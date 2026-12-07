import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  protectedQueryDistributeOutputSchema,
  type ProtectedQueryDistributeOutput,
} from "./protected-query-distribute-output.js";
import { protectedQueryS3OutputSchema, type ProtectedQueryS3Output } from "./protected-query-s3-output.js";
import {
  protectedQuerySingleMemberOutputSchema,
  type ProtectedQuerySingleMemberOutput,
} from "./protected-query-single-member-output.js";

/** Exactly one member is set. */
export type ProtectedQueryOutput = {
  s3?: ProtectedQueryS3Output;
  /** The list of member Amazon Web Services account(s) that received the results of the query. */
  memberList?: ProtectedQuerySingleMemberOutput[];
  distribute?: ProtectedQueryDistributeOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedQueryOutputSchema: Schema<ProtectedQueryOutput> = s.object<ProtectedQueryOutput>(
  {
    s3: s.optional(s.lazy(() => protectedQueryS3OutputSchema)),
    memberList: s.optional(s.array(s.lazy(() => protectedQuerySingleMemberOutputSchema))),
    distribute: s.optional(s.lazy(() => protectedQueryDistributeOutputSchema)),
  },
  { additionalProperties: s.json() },
);
