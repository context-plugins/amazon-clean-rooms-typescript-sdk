import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoRefreshSchema, type AutoRefresh } from "./auto-refresh.js";
import { budgetTypeSchema, type BudgetType } from "./budget-type.js";

export type AccessBudgetDetails = {
  /** The start time for the access budget period. */
  startTime: string;
  /** The end time for the access budget period. */
  endTime?: string;
  /** The remaining budget amount available for use within this access budget. */
  remainingBudget: number;
  /** The total budget allocation amount for this access budget. */
  budget: number;
  /**
   * Specifies the time period for limiting table usage in queries and jobs. For calendar-based
   * periods, the budget can renew if auto refresh is enabled. For lifetime budgets, the limit
   * applies to the total usage throughout the collaboration. Valid values are: CALENDAR_DAY - Limit
   * table usage per day. CALENDAR_WEEK - Limit table usage per week. CALENDAR_MONTH - Limit table
   * usage per month. LIFETIME - Limit total table usage for the collaboration duration.
   */
  budgetType: BudgetType;
  /**
   * Indicates whether the budget automatically refreshes for each time period specified in
   * budgetType. Valid values are: ENABLED - The budget refreshes automatically at the start of each
   * period. DISABLED - The budget must be refreshed manually. NULL - The value is null when
   * budgetType is set to LIFETIME.
   */
  autoRefresh?: AutoRefresh;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessBudgetDetailsSchema: Schema<AccessBudgetDetails> = s.object<AccessBudgetDetails>(
  {
    startTime: s.string(),
    endTime: s.optional(s.string()),
    remainingBudget: s.int(),
    budget: s.int(),
    budgetType: budgetTypeSchema,
    autoRefresh: s.optional(s.lazy(() => autoRefreshSchema)),
  },
  { additionalProperties: s.json() },
);
