"use client";

import { useState } from "react";
import { dollars, site } from "@/config/site";
import { priceGroups } from "@/content/prices";
import { priceLine } from "@/lib/prices";
import { Heat } from "@/components/ui/heading";

/** Every price on one page, with a switch that shows what the care plan does to each. */
export function PriceList() {
  const [plan, setPlan] = useState(false);
  return (
    <>
      <button
        type="button"
        role="switch"
        aria-checked={plan}
        onClick={() => setPlan(!plan)}
        className="group flex min-h-14 items-center gap-4.5 py-1.5 text-[20px] leading-[1.3] font-semibold"
      >
        <span
          aria-hidden="true"
          className="block h-11 w-19.5 flex-none rounded-button border-2 border-ink p-1 transition-colors duration-300 group-aria-checked:bg-ink"
        >
          <span className="block size-8 rounded-[9px] bg-ink transition-[translate,background-color] duration-350 ease-calm group-aria-checked:translate-x-[34px] group-aria-checked:bg-white motion-reduce:transition-none" />
        </span>
        {plan
          ? `With the care plan, ${dollars(site.prices.plan)} a month`
          : "Show me prices with the care plan"}
      </button>
      {priceGroups.map((group) => (
        <div
          key={group.name}
          className="mt-[clamp(36px,4.4vw,64px)] flex flex-wrap gap-x-column gap-y-3.5"
        >
          <Heat as="h2" t={82} className="flex-[1_1_230px] text-group">
            {group.name}
          </Heat>
          <ul className="min-w-0 flex-[3_1_460px] border-b-2 border-ink">
            {group.rows.map((row) => {
              const { now, was } = priceLine(row, plan);
              return (
                <li
                  key={row.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-7 gap-y-1 border-t-2 border-ink pt-4 pb-4.5"
                >
                  <div className="min-w-0 flex-[1_1_280px]">
                    <Heat as="h3" t={82} className="text-title">
                      {row.name}
                    </Heat>
                    <p className="mt-1 max-w-[30em]">{row.text}</p>
                  </div>
                  <p>
                    {was && (
                      <s className="block text-small">
                        <span className="sr-only">Without the plan: </span>
                        {was}
                      </s>
                    )}
                    <Heat
                      t={82}
                      className="text-[clamp(24px,2.3vw,34px)] leading-[1.2] tracking-[-0.03em] whitespace-nowrap"
                    >
                      {now}
                    </Heat>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}
