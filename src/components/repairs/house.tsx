"use client";

import { useEffect, useRef, useState } from "react";
import { parts, type PartId } from "@/content/repairs";
import { Heat } from "@/components/ui/heading";

/** One shape for each part, in the order they are drawn. */
const shapes: [PartId, React.ReactNode][] = [
  ["ducts", <path key="d" d="M130 236V206H436V178H470V236H436V228H350V236H320V228H160V236Z" />],
  ["thermostat", <rect key="t" x="352" y="316" width="30" height="42" rx="7" />],
  ["handler", <rect key="h" x="426" y="262" width="76" height="136" rx="8" />],
  ["filter", <rect key="f" x="426" y="404" width="76" height="24" rx="5" />],
  ["drain", <path key="r" d="M446 434h14v22h96v14h-110z" />],
  ["lines", <path key="l" d="M508 300h92v52h42v14h-56v-52h-78z" />],
  ["outdoor", <rect key="o" x="600" y="366" width="118" height="98" rx="12" />],
];

const wave = (x: number) => `M${x} 254q10 12 0 24q-10 12 0 24`;

/** A cutaway house. Pick a part, on the drawing or by name, to see how it fails. */
export function House() {
  const [chosen, choose] = useState<PartId>("outdoor");
  const drawing = useRef<SVGSVGElement>(null);
  const fan = useRef<SVGPathElement>(null);
  const air = useRef<SVGPathElement>(null);
  const part = parts.find((p) => p.id === chosen)!;

  /** The fan turns and cool air drifts for a few seconds, then everything is still again. */
  function blow() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [fan.current, air.current].forEach((el) => el?.getAnimations().forEach((a) => a.cancel()));
    fan.current?.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(1800deg)" }], {
      duration: 4600,
      easing: "cubic-bezier(.3,.1,.3,1)",
    });
    air.current?.animate(
      [
        { transform: "translateY(-8px)", opacity: 0 },
        { opacity: 0.9, offset: 0.45 },
        { transform: "translateY(22px)", opacity: 0 },
      ],
      { duration: 1500, iterations: 3 },
    );
  }

  useEffect(() => {
    if (!drawing.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        blow();
        observer.disconnect();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(drawing.current);
    return () => observer.disconnect();
  }, []);

  function pick(id: PartId) {
    choose(id);
    blow();
  }

  return (
    <div className="mt-rest flex flex-wrap items-start gap-x-[clamp(32px,4vw,60px)] gap-y-8">
      <div className="min-w-0 flex-[1.35_1_440px]">
        <svg
          ref={drawing}
          viewBox="28 48 706 440"
          role="img"
          aria-label={`A cutaway drawing of a house and its air conditioning. ${part.name} is highlighted.`}
          className="block h-auto w-full fill-none stroke-ink stroke-4"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M10 470H750" />
          <path d="M70 470V210L300 70L530 210V470" className="fill-white/55" />
          <path d="M40 228L300 70L560 228" strokeWidth="10" className="stroke-10" />
          <path d="M70 236H530M400 236V470" />
          {shapes.map(([id, shape]) => (
            <g
              key={id}
              onClick={() => pick(id)}
              className={`cursor-pointer transition-[fill] duration-350 ${id === chosen ? "fill-ink" : "fill-white hover:fill-breeze"}`}
            >
              {shape}
            </g>
          ))}
          <path
            ref={air}
            d={[136, 154, 326, 344].map(wave).join("")}
            className="stroke-3 opacity-55"
          />
          <path
            d="M110 470V404q0-14 14-14h92q14 0 14 14V470M110 432H230"
            className="fill-white/60"
          />
          <g
            className={`pointer-events-none transition-[stroke] duration-350 ${chosen === "outdoor" ? "stroke-white" : ""}`}
          >
            <circle cx="659" cy="415" r="33" />
            <g transform="translate(659 415)">
              <path
                ref={fan}
                d="M0 0q-6-17 8-25M0 0q17-6 25 8M0 0q6 17-8 25M0 0q-17 6-25-8"
                style={{ transformOrigin: "0 0" }}
              />
            </g>
          </g>
        </svg>
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-6.5">
        <div role="group" aria-label="Parts of the system" className="flex flex-wrap gap-2">
          {parts.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === chosen}
              onClick={() => pick(p.id)}
              className="chip"
            >
              {p.name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="flex min-h-[330px] flex-col gap-3.5">
          <Heat as="p" t={86} className="text-answer text-balance">
            {part.wrong}
          </Heat>
          <p className="max-w-[30em]">{part.what}</p>
          <p className="max-w-[30em]">
            <strong>Yours to fix?</strong> {part.you}
          </p>
          <p className="mt-1.5">
            <Heat t={86} className="text-figure">
              {part.price}
            </Heat>
            <br />
            Sample price
          </p>
        </div>
      </div>
    </div>
  );
}
