"use client";

import { useState } from "react";
import { dollars } from "@/config/site";
import { finance, newSystems, sizing, systemOptions } from "@/content/new-systems";
import { perMonth, systemPrice, tonsFor } from "@/lib/system";
import { Heat } from "@/components/ui/heading";
import { Slider } from "@/components/ui/slider";

export function CostTool() {
  const [size, setSize] = useState(1800);
  const [chosen, choose] = useState(1);
  const [monthly, setMonthly] = useState(false);

  const note = [
    `Sample prices, for a system of about ${tonsFor(size)} tons. That’s a starting guess from the size alone, and we measure before we quote.`,
    size > sizing.twoSystemsAbove &&
      "A house this big often needs two systems, which would cost more than this.",
    monthly &&
      `Monthly figures assume ${finance.rate}% interest over ${finance.years} years, subject to approval by ${finance.lender}.`,
  ].filter(Boolean);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-15 gap-y-6">
        <Heat as="h2" t={86} className="text-section">
          {newSystems.cost.title}
        </Heat>
        <div role="group" aria-label="How to show the price" className="flex gap-2">
          <button
            type="button"
            aria-pressed={!monthly}
            onClick={() => setMonthly(false)}
            className="chip"
          >
            Whole price
          </button>
          <button
            type="button"
            aria-pressed={monthly}
            onClick={() => setMonthly(true)}
            className="chip"
          >
            By the month
          </button>
        </div>
      </div>
      <div className="mt-rest">
        <Slider
          label="How big is your house?"
          t={86}
          size="text-[clamp(34px,3.8vw,58px)] leading-[1.1] tracking-[-0.03em]"
          min={800}
          max={4000}
          step={100}
          value={size}
          onChange={setSize}
          text={`${size.toLocaleString("en-US")} sq ft`}
        />
      </div>
      <div className="mt-6.5 flex flex-col gap-2.5">
        {systemOptions.map((o, i) => {
          const price = systemPrice(o, size);
          return (
            <button
              key={o.name}
              type="button"
              aria-pressed={i === chosen}
              onClick={() => choose(i)}
              className="flex flex-wrap items-baseline gap-x-[clamp(24px,3vw,48px)] gap-y-3.5 rounded-3xl bg-white/55 p-[clamp(20px,2.2vw,32px)] transition-colors duration-300 hover:bg-white/80 aria-pressed:bg-ink aria-pressed:text-white"
            >
              <Heat
                t={85}
                className="flex-[0_1_210px] text-[clamp(38px,4vw,62px)] leading-none tracking-[-0.035em]"
              >
                {o.name}
              </Heat>
              <span className="min-w-0 flex-[1.6_1_280px]">
                {o.text}
                <br />
                {o.spec}
              </span>
              <span className="min-w-0 flex-[0_1_200px]">
                <Heat t={85} className="text-answer">
                  {dollars(monthly ? perMonth(price) : price)}
                </Heat>
                <br />
                {monthly ? `a month for ${finance.years} years` : "installed, permit included"}
              </span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-6 max-w-[46em]">
        {note.join(" ")}
      </p>
    </>
  );
}
