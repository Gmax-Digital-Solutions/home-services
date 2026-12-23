export const book = {
  headline: "Let’s get someone to you.",
  what: {
    title: "What’s it doing?",
    tip: "Pick the closest one. We’ll tell you what to do until we get there.",
  },
  when: { title: "When suits you?" },
  where: {
    title: "Where are you?",
    note: "We use your number to text you about this visit, and for nothing else.",
  },
  /** One for each answer given: none, one, two, three. The number is the temperature. */
  progress: [
    { temp: 92, text: "Your house, right now. Every answer cools it down." },
    { temp: 87, text: "Getting better already." },
    { temp: 82, text: "Nearly there." },
    { temp: 77, text: "One tap left." },
  ],
  button: "Book this visit",
  smoke: "If you see smoke or flames, get out and call 911 first.",

  done: {
    title: "You’re booked. It’s all downhill from here.",
    /** The advice for whatever they picked goes under the first one. */
    tipTitle: "While you wait",
    tips: [
      {
        title: "Slow the heat down",
        text: "Close the blinds on the sunny side, and leave the oven for tomorrow.",
      },
      {
        title: "If someone is unwell",
        text: "Babies, older people and anyone who’s ill shouldn’t wait in a hot house. Take them somewhere cool.",
      },
    ],
    demo: "This is a concept site, so nothing was sent and nobody is on the way.",
  },
};
