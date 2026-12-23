import { dollars, site } from "@/config/site";
import type { PriceRow } from "@/content/prices";

export const range = (low: number, high: number) =>
  high === 0 ? "Free" : low === high ? dollars(low) : `${dollars(low)} to ${dollars(high)}`;

/** What a line costs, and what it cost before the care plan if that changed. */
export function priceLine(row: PriceRow, withPlan: boolean): { now: string; was?: string } {
  const full = row.included ? "Included" : range(row.low, row.high);
  if (!withPlan || !row.plan || row.high === 0) return { now: full };
  if (row.plan === "included") return { now: "Included", was: full };
  const cut = (n: number) => Math.round(n * (1 - site.prices.planDiscount / 100));
  return { now: range(cut(row.low), cut(row.high)), was: full };
}
