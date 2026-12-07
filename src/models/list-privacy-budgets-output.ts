import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privacyBudgetSummarySchema, type PrivacyBudgetSummary } from "./privacy-budget-summary.js";

export type ListPrivacyBudgetsOutput = {
  /**
   * An array that summarizes the privacy budgets. The summary includes collaboration information,
   * membership information, privacy budget template information, and privacy budget details.
   */
  privacyBudgetSummaries: PrivacyBudgetSummary[];
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPrivacyBudgetsOutputSchema: Schema<ListPrivacyBudgetsOutput> =
  s.object<ListPrivacyBudgetsOutput>(
    {
      privacyBudgetSummaries: s.array(s.lazy(() => privacyBudgetSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
