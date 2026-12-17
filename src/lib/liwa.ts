import { opportunities, seasons, type Opportunity, type SeasonId } from "@/data/opportunities";

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatAED(n: number) {
  if (n >= 1_000_000) return `AED ${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 10_000) return `AED ${Math.round(n / 1000)}K`;
  return `AED ${n.toLocaleString("en-US")}`;
}

export function formatNumber(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1000) return `${Math.round(n / 1000)}K`;
  return n.toLocaleString("en-US");
}

export function getOpportunity(id: string) {
  return opportunities.find((o) => o.id === id);
}

export function getSeason(id: SeasonId) {
  return seasons.find((s) => s.id === id)!;
}

export function finance(o: Pick<Opportunity, "startupCostAED" | "monthlyRevenueAED" | "monthlyCostAED" | "activeMonths">) {
  const months = o.activeMonths.length;
  const monthlyProfit = o.monthlyRevenueAED - o.monthlyCostAED;
  const annualRevenue = o.monthlyRevenueAED * months;
  const annualProfit = monthlyProfit * months;
  const breakEvenActiveMonths = monthlyProfit > 0 ? Math.ceil(o.startupCostAED / monthlyProfit) : Infinity;
  const roiPct = Math.round(((annualProfit - o.startupCostAED) / o.startupCostAED) * 100);
  const margin = Math.round((monthlyProfit / o.monthlyRevenueAED) * 100);
  return { months, monthlyProfit, annualRevenue, annualProfit, breakEvenActiveMonths, roiPct, margin };
}

export function isActiveIn(o: Opportunity, month: number) {
  return o.activeMonths.includes(month);
}

export function activeNow(month: number) {
  return opportunities.filter((o) => isActiveIn(o, month));
}

export const totals = (() => {
  const yearRevenue = opportunities.reduce((s, o) => s + finance(o).annualRevenue, 0);
  const visitors = opportunities.reduce((s, o) => s + o.demand.visitorsReached, 0);
  const covered = new Set(opportunities.flatMap((o) => o.activeMonths)).size;
  const startup = opportunities.reduce((s, o) => s + o.startupCostAED, 0);
  return { count: opportunities.length, yearRevenue, visitors, monthsCovered: covered, startup };
})();

/** Number of catalog opportunities active per month, Jan..Dec. */
export const monthCoverage = MONTHS.map((_, i) => opportunities.filter((o) => o.activeMonths.includes(i + 1)).length);

/** Simple deterministic hash so generated output is stable for the same input. */
export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pick<T>(arr: T[], seed: number, offset = 0) {
  return arr[(seed + offset) % arr.length];
}
