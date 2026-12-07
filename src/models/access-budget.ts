import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessBudgetDetailsSchema, type AccessBudgetDetails } from "./access-budget-details.js";

export type AccessBudget = {
  /** The Amazon Resource Name (ARN) of the access budget resource. */
  resourceArn: string;
  /** Detailed budget information including time bounds, remaining budget, and refresh settings. */
  details: AccessBudgetDetails[];
  /**
   * The total remaining budget across all budget parameters, showing the lower value between the
   * per-period budget and lifetime budget for this access budget. For individual parameter budgets,
   * see remainingBudget.
   */
  aggregateRemainingBudget: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessBudgetSchema: Schema<AccessBudget> = s.object<AccessBudget>(
  {
    resourceArn: s.string(),
    details: s.array(s.lazy(() => accessBudgetDetailsSchema)),
    aggregateRemainingBudget: s.int(),
  },
  { additionalProperties: s.json() },
);
