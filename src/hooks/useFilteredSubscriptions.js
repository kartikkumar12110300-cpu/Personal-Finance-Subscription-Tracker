import { useMemo } from "react";

/**
 * Returns a filtered + searched subset of subscriptions.
 *
 * @param {Array}  subscriptions
 * @param {string} search
 * @param {string} filterCategory  "All" | category name
 * @param {string} filterStatus    "All" | "Active" | "Paused"
 * @returns {Array}
 */
export function useFilteredSubscriptions(
  subscriptions,
  search,
  filterCategory,
  filterStatus
) {
  return useMemo(() => {
    const q = search.trim().toLowerCase();
    return subscriptions.filter((s) => {
      const matchCat =
        filterCategory === "All" || s.category === filterCategory;
      const matchStatus =
        filterStatus === "All" ||
        (filterStatus === "Active" ? s.active : !s.active);
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q);
      return matchCat && matchStatus && matchSearch;
    });
  }, [subscriptions, search, filterCategory, filterStatus]);
}
