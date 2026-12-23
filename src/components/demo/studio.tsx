"use client";

import { useState } from "react";
import { paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { resetTrial, setTrial, useTrial } from "./store";

const box =
  "mt-1.5 block min-h-12 w-full rounded-xl border-2 border-ink px-3.5 font-normal placeholder:text-lift";

/** Lets a visiting owner see the site with their own name and colours. Demo only. */
export function Studio() {
  const trial = useTrial();
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");

  async function share() {
    const url = new URL("/", window.location.origin);
    if (trial.company.trim()) url.searchParams.set("company", trial.company.trim());
    if (trial.city.trim()) url.searchParams.set("city", trial.city.trim());
    url.searchParams.set("palette", trial.palette);
    try {
      await navigator.clipboard.writeText(url.href);
      setLink("Link copied");
    } catch {
      setLink(url.href);
    }
  }

  if (!open)
    return (
      <button
        type="button"
        data-demo-banner=""
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-40 rounded-button border-2 border-ink bg-white px-4 py-2.5 text-fine font-semibold hover:bg-breeze max-nav:px-3 max-nav:text-[15px] nav:left-1/2 nav:-translate-x-1/2"
      >
        <span className="max-nav:hidden">Demo site. </span>Make it yours
      </button>
    );

  return (
    <section
      aria-label="Make it yours"
      data-demo-banner=""
      data-lenis-prevent=""
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="fixed bottom-4 left-4 z-40 max-h-[calc(100dvh-32px)] w-[min(340px,calc(100vw-32px))] overflow-y-auto rounded-3xl border-2 border-ink bg-white p-5 text-fine nav:left-1/2 nav:-translate-x-1/2"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-title font-bold font-stretch-[90%]">See it as your company</h2>
        <button type="button" onClick={() => setOpen(false)} className="-mt-1 py-2 link">
          Close
        </button>
      </div>
      <label className="mt-3 block font-semibold">
        Company name
        <input
          autoFocus
          type="text"
          maxLength={36}
          value={trial.company}
          placeholder={site.name}
          onChange={(e) => setTrial({ company: e.target.value })}
          className={box}
        />
      </label>
      <label className="mt-3 block font-semibold">
        City
        <input
          type="text"
          maxLength={28}
          value={trial.city}
          placeholder={site.contact.city}
          onChange={(e) => setTrial({ city: e.target.value })}
          className={box}
        />
      </label>
      <div role="group" aria-label="Colors" className="mt-4">
        <p className="font-semibold">Colors</p>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {paletteIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={trial.palette === id}
              onClick={() => setTrial({ palette: id })}
              className="flex min-h-12 items-center gap-2.5 rounded-xl border-2 border-ink px-2.5 aria-pressed:bg-ink aria-pressed:text-white"
            >
              <span aria-hidden="true" className="flex overflow-hidden rounded-md">
                {(["at96", "at86", "at74"] as const).map((k) => (
                  <span key={k} className="h-6 w-3" style={{ background: palettes[id][k] }} />
                ))}
              </span>
              {palettes[id].label}
            </button>
          ))}
        </div>
      </div>
      <a
        href={site.agency.url}
        target="_blank"
        rel="noopener"
        className="mt-5 go block px-4 py-3.5"
      >
        Ask {site.agency.short} to build yours
      </a>
      <div className="mt-2 flex justify-between gap-4">
        <button type="button" onClick={share} className="py-2 link">
          Copy a link to this version
        </button>
        <button
          type="button"
          onClick={() => {
            resetTrial();
            setLink("");
          }}
          className="py-2 link"
        >
          Start over
        </button>
      </div>
      <p role="status" className="break-all">
        {link}
      </p>
    </section>
  );
}
