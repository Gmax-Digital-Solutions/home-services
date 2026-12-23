import { site } from "@/config/site";

export type PriceRow = {
  name: string;
  text: string;
  /** Dollars. Use the same number twice for one price, and 0 for free. */
  low: number;
  high: number;
  /** What the care plan does to it. */
  plan?: "included" | "discount";
  /** Says "Included" in place of a price. */
  included?: boolean;
};

const { visit } = site.prices;

export const priceGroups: { name: string; rows: PriceRow[] }[] = [
  {
    name: "Visits",
    rows: [
      {
        name: "A visit, day or night",
        low: visit,
        high: visit,
        plan: "included",
        text: "We test the whole system and tell you what’s wrong. It comes off the bill if you go ahead.",
      },
      {
        name: "Second opinion",
        low: 0,
        high: 0,
        text: "Someone told you to replace it? We’ll look for free.",
      },
      {
        name: "Seasonal clean",
        low: 149,
        high: 149,
        plan: "included",
        text: "Coil, drain, filter and a full check. Included twice a year in the care plan.",
      },
    ],
  },
  {
    name: "Repairs",
    rows: [
      {
        name: "Clear a blocked drain",
        low: 120,
        high: 260,
        plan: "discount",
        text: "We flush the line, clean the pan and test the safety switch.",
      },
      {
        name: "Replace a capacitor",
        low: 180,
        high: 280,
        plan: "discount",
        text: "The most common fix in Florida. About half an hour.",
      },
      {
        name: "Replace a thermostat",
        low: 140,
        high: 380,
        plan: "discount",
        text: "The low end is a simple one. The high end learns your week.",
      },
      {
        name: "Fan or blower motor",
        low: 380,
        high: 750,
        plan: "discount",
        text: "Outdoor fans cost less than indoor blowers.",
      },
      {
        name: "Find and fix a leak",
        low: 350,
        high: 900,
        plan: "discount",
        text: "Includes the refrigerant to top it back up.",
      },
      {
        name: "Seal the ducts",
        low: 250,
        high: 1200,
        plan: "discount",
        text: "Depends how many, and how hard they are to reach.",
      },
    ],
  },
  {
    name: "New systems",
    rows: [
      { name: "A smaller house", low: 8000, high: 13000, text: "Up to about 1,200 square feet." },
      { name: "A bigger house", low: 9000, high: 15000, text: "About 1,800 square feet." },
      {
        name: "Permit and inspection",
        low: 0,
        high: 0,
        included: true,
        text: "Always included in the price we write down.",
      },
    ],
  },
];

export const prices = {
  headline: "The prices, before you call.",
  intro:
    "Most AC companies say “call for a price.” That’s us calling it for you. These are samples, laid out the way we’d show the real ones.",
  care: {
    title: "The care plan.",
    note: "A sample price. Stop whenever you like.",
    label: "Start the care plan",
    points: [
      {
        title: "Two visits a year",
        text: "Spring and fall. We clean the coil, clear the drain and check the charge, before it can turn into a repair.",
      },
      {
        title: "No visit fee, ever",
        text: `The $${visit} is gone for as long as you’re on the plan.`,
      },
      {
        title: "Ten percent off repairs",
        text: "Turn on the switch above to see it in every price.",
      },
      {
        title: "You go to the front",
        text: "On the hottest day of the year, plan homes are first in line.",
      },
    ],
  },
  never: {
    title: "What you’ll never see on the bill.",
    items: [
      { title: "After-hours fees", text: "Nine at night costs what noon costs." },
      { title: "Fuel charges", text: "Driving to you is our job." },
      { title: "A surprise total", text: "If the price has to change, we stop and ask." },
      { title: "A part you didn’t need", text: "We show you the old one before we take it away." },
    ],
  },
  closing: {
    title: "Now you know.",
    text: "Tell us what it’s doing, and we’ll tell you which line you’re probably on.",
  },
};
