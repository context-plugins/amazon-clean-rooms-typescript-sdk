import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedJobS3OutputSchema, type ProtectedJobS3Output } from "./protected-job-s3-output.js";
import {
  protectedJobSingleMemberOutputSchema,
  type ProtectedJobSingleMemberOutput,
} from "./protected-job-single-member-output.js";

/** Exactly one member is set. */
export type ProtectedJobOutput = {
  s3?: ProtectedJobS3Output;
  /** The list of member Amazon Web Services account(s) that received the results of the job. */
  memberList?: ProtectedJobSingleMemberOutput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protectedJobOutputSchema: Schema<ProtectedJobOutput> = s.object<ProtectedJobOutput>(
  {
    s3: s.optional(s.lazy(() => protectedJobS3OutputSchema)),
    memberList: s.optional(s.array(s.lazy(() => protectedJobSingleMemberOutputSchema))),
  },
  { additionalProperties: s.json() },
);
