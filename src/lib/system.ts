import { finance, sizing, type SystemOption } from "@/content/new-systems";

/** Cooling needed, in tons, guessed from floor area alone. Half tons, from 1.5 to 5. */
export function tonsFor(squareFeet: number) {
  const tons = Math.round((squareFeet / sizing.squareFeetPerTon) * 2) / 2;
  return Math.min(sizing.most, Math.max(sizing.least, tons));
}

export const systemPrice = (option: Pick<SystemOption, "extra">, squareFeet: number) =>
  Math.round((sizing.base + tonsFor(squareFeet) * sizing.perTon + option.extra) / 50) * 50;

/** What a price costs each month, borrowed at the sample rate. */
export function perMonth(price: number) {
  const rate = finance.rate / 100 / 12;
  return (price * rate) / (1 - (1 + rate) ** -(finance.years * 12));
}
