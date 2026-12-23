export type Verdict = "fix" | "both" | "replace";

/**
 * Fix it, or replace it? Multiplies the system's age by the repair quote, a rule of thumb
 * many contractors use. Under $5,000 the repair is worth it. In the middle it could go either
 * way, unless the system is old and the repair isn't cheap.
 */
export function advise(age: number, quote: number): Verdict {
  const score = age * quote;
  if (score < 5000) return "fix";
  if (score < 15000 && (age < 17 || quote < 600)) return "both";
  return "replace";
}
