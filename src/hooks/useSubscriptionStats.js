import { useMemo } from "react";
import { CATEGORY_COLORS } from "../data/constants";
import { nextRenewal, daysUntil } from "../utils/formatters";

/**
 * Derives all summary stats from a subscriptions array.
 * Pure computation – no side effects.
 *
 * @param {Array}  subscriptions
 * @param {number} budget
 * @returns {Object}
 */
export function useSubscriptionStats(subscriptions, budget) {
  return useMemo(() => {
    const active = subscriptions.filter((s) => s.active);

    const monthlyTotal = active.reduce((sum, s) => sum + s.amount, 0);
    const annualTotal  = monthlyTotal * 12;
    const avgPerSub    = active.length ? monthlyTotal / active.length : 0;
    const paused       = subscriptions.filter((s) => !s.active).length;

    const upcoming = active
      .map((s) => ({ ...s, renewal: nextRenewal(s.renewalDay) }))
      .map((s) => ({ ...s, days: daysUntil(s.renewal) }))
      .filter((s) => s.days >= 0 && s.days <= 7)
      .sort((a, b) => a.days - b.days);

    const categoryBreakdown = Object.entries(
      active.reduce((acc, s) => {
        acc[s.category] = (acc[s.category] || 0) + s.amount;
        return acc;
      }, {})
    ).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || "#94A3B8",
    }));

    const budgetUsed      = monthlyTotal / budget;
    const budgetRemaining = Math.max(budget - monthlyTotal, 0);
    const overBudget      = monthlyTotal > budget;

    return {
      active,
      monthlyTotal,
      annualTotal,
      avgPerSub,
      paused,
      upcoming,
      categoryBreakdown,
      budgetUsed,
      budgetRemaining,
      overBudget,
    };
  }, [subscriptions, budget]);
}
