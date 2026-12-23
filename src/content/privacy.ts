import { site } from "@/config/site";

/** Sample wording. Have a Florida lawyer read it before a real site goes live. */
export const privacy = {
  headline: "What we do with your details.",
  intro: "Short version: we use them to fix your AC, and we don’t sell them to anyone.",
  note: "A sample policy for a concept site. A real company needs its own, checked by a Florida lawyer.",
  updated: "Last updated [date]",
  sections: [
    {
      title: "What we ask for",
      text: "Your name, mobile number, address and what the AC is doing. That’s what it takes to send someone.",
    },
    {
      title: "What we do with it",
      text: "We book the visit, text you about it, and keep a record of the work for your warranty.",
    },
    { title: "Texts", text: "You’ll get a few per visit. Reply STOP and they end." },
    {
      title: "Who else sees it",
      text: "The company that runs our booking system and the one that takes card payments. [Name them here.] The city sees your address if you need a permit.",
    },
    {
      title: "How long we keep it",
      text: "As long as your warranty runs, then [number] years for our tax records.",
    },
    {
      title: "Ask to see it, fix it or delete it",
      text: `Call ${site.contact.phone} or write to ${site.contact.email}. A person will sort it out.`,
    },
  ],
};
