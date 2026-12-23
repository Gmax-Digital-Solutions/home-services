/** The rules for the booking form. The page and the server both use them. */
export const isName = (v: string) => v.trim().length > 1;
export const isPhone = (v: string) =>
  /^[\d\s().+-]+$/.test(v.trim()) && /^1?\d{10}$/.test(v.replace(/\D/g, ""));
export const isAddress = (v: string) => v.trim().length > 5;

export const messages = {
  what: "Pick what it’s doing.",
  slot: "Pick a time.",
  name: "Tell us who to ask for.",
  phone: "We need a 10-digit number to text.",
  address: "We need a street address to drive to.",
};

/** ["a", "b", "c"] becomes "a, b and c". */
export const listOf = (items: string[]) => items.join(", ").replace(/, ([^,]*)$/, " and $1");
