import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { protectedJobSummarySchema, type ProtectedJobSummary } from "./protected-job-summary.js";

export type ListProtectedJobsOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** A list of protected job summaries. */
  protectedJobs: ProtectedJobSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProtectedJobsOutputSchema: Schema<ListProtectedJobsOutput> =
  s.object<ListProtectedJobsOutput>(
    {
      nextToken: s.optional(s.string()),
      protectedJobs: s.array(s.lazy(() => protectedJobSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
