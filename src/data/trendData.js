import { MONTHS } from "./constants";

const BASE = 3800;

const TREND_DATA = MONTHS.map((month, i) => ({
  month,
  amount: BASE + Math.round(Math.sin(i * 0.7) * 400 + i * 30),
}));

export default TREND_DATA;
