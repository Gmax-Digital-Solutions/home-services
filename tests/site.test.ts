import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, type Palette } from "@/config/palettes";
import { site } from "@/config/site";
import { jobSlugs } from "@/content/jobs";
import { newSystems, systemOptions } from "@/content/new-systems";
import { priceGroups } from "@/content/prices";
import { parts } from "@/content/repairs";
import { advise } from "@/lib/advice";
import { listOf } from "@/lib/checks";
import { visitSchema } from "@/lib/forms";
import { colorAt, cooling, typeAt } from "@/lib/heat";
import { priceLine } from "@/lib/prices";
import { hourIn, openDays, windowText } from "@/lib/slots";
import { perMonth, systemPrice, tonsFor } from "@/lib/system";

const light = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("colours", () => {
  type Colour = Exclude<keyof Palette, "label"> | "white";
  // The last number is the least contrast allowed: 4.5 for reading text, 3 for shapes.
  const pairs: [Colour, Colour, number][] = [
    ["ink", "at96", 4.5],
    ["ink", "at92", 4.5],
    ["ink", "at86", 4.5],
    ["ink", "at80", 4.5],
    ["ink", "at74", 4.5],
    ["ink", "breeze", 4.5],
    ["ink", "bubble", 4.5],
    ["ink", "mist", 4.5],
    ["white", "ink", 4.5],
    ["white", "lift", 4.5],
    ["mist", "ink", 4.5],
    ["mid", "ink", 3],
  ];
  for (const p of Object.values(palettes))
    it.each(pairs)(`${p.label}: %s on %s is readable`, (a, b, least) => {
      const hex = (k: Colour) => (k === "white" ? "#FFFFFF" : p[k]);
      expect(contrast(hex(a), hex(b))).toBeGreaterThanOrEqual(least);
    });
});

describe("photos", () => {
  it.each(Object.values(images))("$src exists", ({ src }) =>
    expect(existsSync(`public${src}`)).toBe(true),
  );
});

describe("the thermometer", () => {
  it("uses the palette at its own temperatures, and mixes between them", () => {
    expect(colorAt(96)).toBe("var(--c-at96)");
    expect(colorAt(120)).toBe("var(--c-at96)");
    expect(colorAt(74)).toBe("var(--c-at74)");
    expect(colorAt(60)).toBe("var(--c-at74)");
    expect(colorAt(77)).toBe("color-mix(in oklab, var(--c-at80) 50.0%, var(--c-at74))");
  });
  it("starts each page at its own temperature and ends at 74", () => {
    expect(cooling(86)).toMatch(/var\(--c-at86\) 4\.0%.*var\(--c-at74\) 98\.0%\)$/);
    expect(cooling(86)).not.toContain("at92");
  });
  it("widens type in the heat", () => {
    expect(typeAt(96)).toEqual({ fontStretch: "118%", fontWeight: 600 });
    expect(typeAt(74)).toEqual({ fontStretch: "76%", fontWeight: 690 });
  });
});

describe("fix it, or replace it", () => {
  it.each([
    [3, 900, "fix"],
    [12, 400, "fix"],
    [12, 900, "both"],
    [20, 500, "both"],
    [20, 650, "replace"],
    [10, 1500, "replace"],
    [25, 4000, "replace"],
  ])("%i years and $%i: %s", (age, quote, answer) => expect(advise(age, quote)).toBe(answer));
});

describe("a new system", () => {
  it("guesses a size in half tons, within what a house can take", () => {
    expect(tonsFor(1800)).toBe(3.5);
    expect(tonsFor(400)).toBe(1.5);
    expect(tonsFor(9000)).toBe(5);
  });
  it("prices the three for an 1,800 square foot house", () =>
    expect(systemOptions.map((o) => systemPrice(o, 1800))).toEqual([9250, 11650, 14850]));
  it("spreads a price over ten years", () => expect(Math.round(perMonth(11650))).toBe(153));
  it("splits the whole price", () =>
    expect(newSystems.money.split.reduce((sum, s) => sum + s.share, 0)).toBe(100));
});

describe("prices", () => {
  const row = (name: string) => priceGroups.flatMap((g) => g.rows).find((r) => r.name === name)!;
  it("reads the way people write prices", () => {
    expect(priceLine(row("A visit, day or night"), false).now).toBe(`$${site.prices.visit}`);
    expect(priceLine(row("Second opinion"), false).now).toBe("Free");
    expect(priceLine(row("Seal the ducts"), false).now).toBe("$250 to $1,200");
    expect(priceLine(row("Permit and inspection"), true)).toEqual({ now: "Included" });
  });
  it("takes the care plan off repairs and visits, and nothing else", () => {
    expect(priceLine(row("Replace a capacitor"), true)).toEqual({
      now: "$162 to $252",
      was: "$180 to $280",
    });
    expect(priceLine(row("Seasonal clean"), true)).toEqual({ now: "Included", was: "$149" });
    expect(priceLine(row("A bigger house"), true).was).toBeUndefined();
    expect(priceLine(row("Second opinion"), true).was).toBeUndefined();
  });
  it.each(priceGroups.flatMap((g) => g.rows))("$name: low comes before high", ({ low, high }) =>
    expect(low).toBeLessThanOrEqual(high),
  );
});

describe("lists", () => {
  it("uses each problem and part once", () => {
    expect(new Set(jobSlugs).size).toBe(jobSlugs.length);
    expect(new Set(parts.map((p) => p.id)).size).toBe(7);
  });
  it("joins words", () => {
    expect(listOf(["a time"])).toBe("a time");
    expect(listOf(["a", "b", "c"])).toBe("a, b and c");
  });
});

describe("times", () => {
  it("uses the clock in Florida, not the server’s", () =>
    expect(hourIn(new Date("2026-12-23T03:30:00Z"))).toBe("Tue 22"));
  it("says midnight as 00", () => expect(hourIn(new Date("2026-12-23T05:10:00Z"))).toBe("Wed 00"));
  it.each([
    [8, "8 to 9 am"],
    [11, "11 to noon"],
    [12, "12 to 1 pm"],
    [20, "8 to 9 pm"],
  ])("writes %i as %s", (hour, text) => expect(windowText(hour)).toBe(text));
  it("only offers windows that are still ahead", () => {
    expect(openDays("Tue 13")[0]).toMatchObject({
      id: "today",
      slots: ["2 to 3 pm", "5 to 6 pm", "8 to 9 pm"],
    });
    expect(openDays("Tue 14")[0].slots).toHaveLength(2);
  });
  it("drops today once the last window has gone", () =>
    expect(openDays("Tue 23").map((d) => d.id)).toEqual(["tomorrow", "later"]));
  it("knows when the week has run out", () => {
    expect(openDays("Thu 10").at(-1)?.label).toBe("Later this week");
    expect(openDays("Fri 10").at(-1)?.label).toBe("Early next week");
  });
  it("shows everything until the time is known", () =>
    expect(openDays(null)[0].slots).toHaveLength(site.booking.windows.length));
});

describe("booking", () => {
  const good = {
    what: "ice",
    day: "tomorrow" as const,
    slot: windowText(site.booking.windows[0]),
    name: "Ana",
    phone: "(407) 555-0174",
    address: "12 Lake Street",
  };
  const ok = (change = {}) => visitSchema.safeParse({ ...good, ...change }).success;

  it.each(["(407) 555-0174", "+1 407 555 0174", "4075550174"])("accepts %s", (phone) =>
    expect(ok({ phone })).toBe(true),
  );
  it.each([
    ["a problem we don’t list", { what: "haunted" }],
    ["no time", { slot: "" }],
    ["a time we don’t offer", { slot: "3 to 4 am" }],
    ["a day we don’t offer", { day: "yesterday" }],
    ["no name", { name: " " }],
    ["a short number", { phone: "555-0174" }],
    ["half an address", { address: "12" }],
  ])("refuses %s", (_, change) => expect(ok(change)).toBe(false));
});
