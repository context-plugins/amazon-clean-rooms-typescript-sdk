import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collaborationPrivacyBudgetTemplateSummarySchema,
  type CollaborationPrivacyBudgetTemplateSummary,
} from "./collaboration-privacy-budget-template-summary.js";

export type ListCollaborationPrivacyBudgetTemplatesOutput = {
  /** The pagination token that's used to fetch the next set of results. */
  nextToken?: string;
  /**
   * An array that summarizes the collaboration privacy budget templates. The summary includes
   * collaboration information, creation information, the privacy budget type.
   */
  collaborationPrivacyBudgetTemplateSummaries: CollaborationPrivacyBudgetTemplateSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCollaborationPrivacyBudgetTemplatesOutputSchema: Schema<ListCollaborationPrivacyBudgetTemplatesOutput> =
  s.object<ListCollaborationPrivacyBudgetTemplatesOutput>(
    {
      nextToken: s.optional(s.string()),
      collaborationPrivacyBudgetTemplateSummaries: s.array(
        s.lazy(() => collaborationPrivacyBudgetTemplateSummarySchema),
      ),
    },
    { additionalProperties: s.json() },
  );
