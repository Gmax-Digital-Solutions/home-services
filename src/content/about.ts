import type { ImageKey } from "@/config/images";
import { site } from "@/config/site";

export type Message = { from: "us" | "you"; text: string; photo?: ImageKey };

/** `{company}` becomes the company's name. */
export const about = {
  headline: "The person who answers knows the person who’s coming.",
  why: {
    title: "Why seventy-four?",
    text: "Every house has an argument about the thermostat. One person wants 68. Another wants 78 and a lower bill. Seventy-four is where most of those arguments end.",
    more: "So that’s the job. Not “HVAC solutions.” We get your house to the number everybody can live with, and we keep it there.",
  },

  texts: {
    title: "You’re never guessing.",
    text: "From the call until the house is cold, you get a text at every step. Tap through one evening.",
    steps: [
      {
        name: "You call",
        at: "4:40",
        messages: [
          {
            from: "us",
            text: "Hi, it’s {company}. Thanks for calling. Someone will be with you between 5 and 6 tonight.",
          },
          { from: "you", text: "Thank you. It’s 88 in here." },
          {
            from: "us",
            text: "We’re hurrying. Close the blinds on the sunny side and it’ll climb more slowly.",
          },
        ],
      },
      {
        name: "He’s on his way",
        at: "5:30",
        messages: [
          {
            from: "us",
            photo: "technician",
            text: "This is Marcus. He’s 20 minutes away and he’ll be the one at your door.",
          },
          { from: "you", text: "Great, the dog is friendly" },
          { from: "us", text: "So is Marcus." },
        ],
      },
      {
        name: "The price",
        at: "6:05",
        messages: [
          {
            from: "us",
            text: `Marcus found it. The capacitor in the outdoor unit has failed. The price is $240, and the $${site.prices.visit} visit comes off that. Reply YES and he’ll start.`,
          },
          { from: "you", text: "YES" },
        ],
      },
      {
        name: "It’s cold",
        at: "6:50",
        messages: [
          {
            from: "us",
            text: "It’s running and the air is cold. Your house should be at 74 by about midnight.",
          },
          { from: "you", text: "Already feels better" },
          { from: "us", text: "Marcus will text tomorrow to check. Sleep well." },
        ],
      },
    ] as { name: string; at: string; messages: Message[] }[],
    /** The step shown first, counting from 0. */
    first: 1,
  },

  paid: {
    title: "How we’re paid matters.",
    items: [
      {
        title: "By the hour, not by the sale",
        text: "Nobody earns more by finding something wrong. So when we say it needs replacing, it does.",
      },
      {
        title: "Licensed, and on record",
        text: "Our state license number is on every van, every ad and every invoice. Look it up before you let us in.",
      },
      {
        title: "The same faces",
        text: "You can ask for the person who came last time. They already know where your breaker box is.",
      },
    ],
  },

  /** Add `photo` (a name from src/config/images.ts) to replace a placeholder. */
  team: {
    title: "The people.",
    text: "[Your own team’s photos go here. Nothing else on the site will build more trust.]",
    people: [
      { name: "[Name]", role: "Answers the phone", who: "the dispatcher" },
      { name: "[Name]", role: "Technician", who: "a technician" },
      { name: "[Name]", role: "Technician", who: "a technician" },
      { name: "[Name]", role: "Installs new systems", who: "the installer" },
    ] as { name: string; role: string; who: string; photo?: ImageKey }[],
  },

  area: {
    title: "Is your street on our way?",
    note: "Sample driving time from our shop, without rush hour.",
    /** Minutes from the shop. */
    towns: [
      { name: "Downtown Orlando", minutes: 10 },
      { name: "Winter Park", minutes: 15 },
      { name: "Lake Nona", minutes: 25 },
      { name: "Kissimmee", minutes: 30 },
      { name: "Windermere", minutes: 25 },
      { name: "Winter Garden", minutes: 30 },
      { name: "Altamonte Springs", minutes: 20 },
      { name: "Oviedo", minutes: 30 },
      { name: "Apopka", minutes: 30 },
      { name: "Sanford", minutes: 35 },
    ],
    /** Shown in the demo when a visitor types in another city. */
    generic: [
      { name: "Downtown {city}", minutes: 10 },
      { name: "North {city}", minutes: 20 },
      { name: "South {city}", minutes: 20 },
      { name: "East {city}", minutes: 25 },
      { name: "West {city}", minutes: 25 },
    ],
  },

  closing: {
    title: "Come and meet us. At your place.",
    text: "Bring the problem. We’ll bring the van.",
  },
};
