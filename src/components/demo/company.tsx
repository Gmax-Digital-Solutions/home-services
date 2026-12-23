"use client";

import { site } from "@/config/site";
import { useTrial } from "./store";

/** The company's name and city. In the demo, a visitor can swap in their own. */
export function useNames() {
  const trial = useTrial();
  const company = trial.company.trim();
  const city = trial.city.trim();
  return {
    company: company || site.name,
    city: city || site.contact.city,
    renamed: !!company,
    moved: !!city,
    /** Puts both into a sentence from src/content. */
    fill: (text: string) =>
      text
        .replaceAll("{company}", company || site.name)
        .replaceAll("{city}", city || site.contact.city),
  };
}

export function CompanyName() {
  return useNames().company;
}

/** The logo: the name in text. */
export function Wordmark() {
  const { company, renamed } = useNames();
  return (
    <span className="font-wide font-[650] tracking-[-0.03em] font-stretch-[100%]">
      {renamed ? company : site.wordmark}
    </span>
  );
}

export function CompanyCity({ withState = false }: { withState?: boolean }) {
  const { city } = useNames();
  return withState ? `${city}, ${site.contact.state}` : city;
}

export function DemoNote() {
  const { company, renamed } = useNames();
  return renamed
    ? `Demo site by ${site.agency.name}, previewed as ${company}. The prices, times and promises are samples.`
    : `Concept site by ${site.agency.name}. ${site.name} is a made-up company, and its prices, times and promise are samples.`;
}
