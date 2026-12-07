import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the time period for limiting table usage in queries and jobs. For calendar-based
 * periods, the budget can renew if auto refresh is enabled. For lifetime budgets, the limit applies
 * to the total usage throughout the collaboration. Valid values are: CALENDAR_DAY - Limit table
 * usage per day. CALENDAR_WEEK - Limit table usage per week. CALENDAR_MONTH - Limit table usage per
 * month. LIFETIME - Limit total table usage for the collaboration duration.
 */
export const BudgetType = {
  CalendarDay: "CALENDAR_DAY",
  CalendarMonth: "CALENDAR_MONTH",
  CalendarWeek: "CALENDAR_WEEK",
  Lifetime: "LIFETIME",
} as const;
export type BudgetType = (typeof BudgetType)[keyof typeof BudgetType] | (string & {});

export const budgetTypeSchema: EnumSchema<BudgetType> = s.enumOf<BudgetType>(BudgetType);
