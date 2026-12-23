import type { Reading } from "@/components/ui/readings";
import type { Verdict } from "@/lib/advice";

/** `{city}` becomes the company's city. */
export const home = {
  headline: ["You’ll", "sleep", "tonight."],
  /** Changes as the dial is turned down. The first one whose `above` fits is shown. */
  say: [
    {
      above: 89,
      text: "96° outside, and the AC just quit. Turn it down and see how tonight could go.",
    },
    { above: 79, text: "Going down. Keep turning." },
    {
      above: 0,
      text: "74° and quiet. This is what we fix, all over {city}, every day until 10 pm.",
    },
  ],

  fan: {
    title: "The fan only moves the hot air around.",
    text: [
      "You’ve opened the windows. The dog has moved to the bathroom floor. The kids are up at eleven, and so are you.",
      "Call us. A person answers, gives you a time, and shows up inside it.",
    ],
  },

  tonight: {
    title: "How tonight goes.",
    readings: [
      {
        at: "4:40 pm",
        temp: 88,
        drop: 0,
        text: "You call. We tell you when we’ll be there and who’s coming.",
      },
      {
        at: "5:50 pm",
        temp: 89,
        drop: 0,
        text: "Marcus pulls in. He finds the fault, writes down the price, and waits for your yes.",
      },
      {
        at: "6:45 pm",
        temp: 87,
        drop: 34,
        text: "Cold air again. He stays until the number starts to drop.",
      },
      { at: "9:00 pm", temp: 80, drop: 118, text: "The kids are down." },
      { at: "Midnight", temp: 74, drop: 206, text: "So are you." },
    ] satisfies Reading[],
    note: "A sample evening. A house takes a few hours to cool, and we’ll tell you how long yours should take.",
  },

  doing: {
    title: "What’s it doing?",
    text: "Pick the closest one. We’ll tell you what it usually is, and what to do before we get there.",
  },

  door: {
    title: "You’ll know who’s at the door.",
    text: "We text you a name and a photo before anyone leaves the shop.",
    promises: [
      { title: "The price comes first", text: "In writing. If it changes, we stop and ask you." },
      {
        title: "Nobody’s paid to sell you a new one",
        text: "Our technicians earn the same whether they fix it or replace it.",
      },
      {
        title: "If it isn’t cooling, you don’t pay",
        text: "We come back until it is. The visit is on us.",
      },
    ],
  },

  fix: {
    title: "Fix it, or replace it?",
    verdicts: {
      fix: {
        title: "Fix it.",
        text: "It has years left in it. If anyone tells you to replace it at this price, get a second opinion. Ours is free.",
      },
      both: {
        title: "Ask for both.",
        text: "It could go either way. We’ll write down the repair and the new system, side by side, and leave you to think.",
      },
      replace: {
        title: "Replace it.",
        text: "You’d be putting good money into a system that’s near the end. A new one costs less to run and starts its warranty over.",
      },
    } satisfies Record<Verdict, { title: string; text: string }>,
  },

  care: {
    title: "Leave the heat where it belongs.",
    text: "Two visits a year keep most breakdowns from ever happening. We clean the coil, clear the drain and check the charge.",
  },

  night: {
    title: "It’s 74° in there.",
    text: "Tell us what’s wrong and we’ll give you a one-hour window.",
  },
};
