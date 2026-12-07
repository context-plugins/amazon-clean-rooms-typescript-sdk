import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privacyBudgetTemplateSummarySchema,
  type PrivacyBudgetTemplateSummary,
} from "./privacy-budget-template-summary.js";

export type ListPrivacyBudgetTemplatesOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /**
   * An array that summarizes the privacy budget templates. The summary includes collaboration
   * information, creation information, and privacy budget type.
   */
  privacyBudgetTemplateSummaries: PrivacyBudgetTemplateSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPrivacyBudgetTemplatesOutputSchema: Schema<ListPrivacyBudgetTemplatesOutput> =
  s.object<ListPrivacyBudgetTemplatesOutput>(
    {
      nextToken: s.optional(s.string()),
      privacyBudgetTemplateSummaries: s.array(s.lazy(() => privacyBudgetTemplateSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
