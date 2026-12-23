import type { Reading } from "@/components/ui/readings";

export const newSystems = {
  headline: ["Buy it once.", "Buy the right one."],
  intro:
    "A new system is one of the biggest things you’ll buy for your house. You should know what it costs, and why, before anyone sits at your kitchen table.",
  cost: { title: "What would yours cost?" },
  size: {
    title: "Too big is as bad as too small.",
    text: "A system that’s too big cools the air fast, shuts off, and never gets the damp out. You end up cold and sticky.",
    more: "So we measure. Every room, every window, which way the house faces and how much insulation is up there. It takes about an hour, it’s free, and we leave you the numbers.",
  },
  money: {
    title: "Where the money goes.",
    /** Shares of the price. They have to add up to 100. */
    split: [
      {
        name: "The equipment",
        share: 46,
        text: "Indoor and outdoor units, matched to each other.",
      },
      { name: "The work", share: 27, text: "Two people for a day." },
      { name: "Pipes, pad and wiring", share: 12, text: "New where the old is worn, not patched." },
      { name: "Permit and inspection", share: 5, text: "The city checks our work. You want that." },
      { name: "Our margin", share: 10, text: "It keeps the phones answered at nine at night." },
    ],
    note: "A sample split. Your quote shows the real one, in dollars.",
  },
  day: {
    title: "Hot at noon. Cold by dinner.",
    readings: [
      { at: "8:00 am", temp: 77, drop: 120, text: "Floors covered. The old system comes out." },
      {
        at: "Noon",
        temp: 84,
        drop: 26,
        text: "The warmest it gets. We bring a fan and a cooler of water.",
      },
      { at: "2:30 pm", temp: 85, drop: 0, text: "New system in. We test every joint." },
      { at: "4:00 pm", temp: 81, drop: 60, text: "It’s on. We balance each room." },
      {
        at: "6:30 pm",
        temp: 74,
        drop: 160,
        text: "Dinner. The old one is already at the recycler.",
      },
    ] satisfies Reading[],
    note: "A sample install day, for a house with one system.",
  },
  closing: {
    title: "See both prices, side by side.",
    text: "We’ll write down the repair and the new system, and leave you alone to think.",
    label: "Book a free visit",
  },
};

export type SystemOption = {
  name: string;
  text: string;
  /** Efficiency and warranty. */
  spec: string;
  /** Added to the price of the simplest one, in dollars. */
  extra: number;
};

export const systemOptions: SystemOption[] = [
  {
    name: "Steady",
    text: "One speed, on or off. The honest choice for a smaller house, or one you’ll sell in a few years.",
    spec: "15.2 SEER2, 10 years on parts",
    extra: 0,
  },
  {
    name: "Quiet",
    text: "Two speeds. It runs low most of the day, so rooms stay even and the air feels drier.",
    spec: "17 SEER2, 10 years on parts and labor",
    extra: 2400,
  },
  {
    name: "Silent",
    text: "It adjusts itself all day long. The lowest bills, and you’ll forget it’s on.",
    spec: "20 SEER2, 12 years on parts and labor",
    extra: 5600,
  },
];

/** How the sample price is worked out: base + tons x perTon + the option's extra. */
export const sizing = {
  squareFeetPerTon: 500,
  least: 1.5,
  most: 5,
  base: 5200,
  perTon: 1150,
  /** Above this many square feet, we say that two systems may be needed. */
  twoSystemsAbove: 2700,
};
export const finance = { rate: 9.9, years: 10, lender: "[lender]" };
