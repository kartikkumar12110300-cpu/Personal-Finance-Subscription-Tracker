/**
 * Format a number as Indian Rupee currency.
 * @param {number} n
 * @returns {string}
 */
export const fmt = (n) =>
  new Intl.NumberFormat("en-IN", {
    style:                 "currency",
    currency:              "INR",
    maximumFractionDigits: 0,
  }).format(n);

/**
 * Compact currency (e.g. ₹1.2K)
 * @param {number} n
 * @returns {string}
 */
export const fmtCompact = (n) =>
  new Intl.NumberFormat("en-IN", {
    style:                 "currency",
    currency:              "INR",
    maximumFractionDigits: 0,
    notation:              "compact",
  }).format(n);

/**
 * Days from today until a given ISO date string.
 * @param {string} dateStr
 * @returns {number}
 */
export const daysUntil = (dateStr) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86_400_000);
};

/**
 * Calculate the next renewal date (ISO string) given a day-of-month.
 * @param {number} renewalDay  1–28
 * @returns {string}
 */
export const nextRenewal = (renewalDay) => {
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth();
  const candidate = new Date(y, m, renewalDay);
  if (candidate <= today) candidate.setMonth(candidate.getMonth() + 1);
  return candidate.toISOString().split("T")[0];
};

/**
 * Human-readable days label.
 * @param {number} days
 * @returns {string}
 */
export const daysLabel = (days) => {
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `${days} days`;
};
