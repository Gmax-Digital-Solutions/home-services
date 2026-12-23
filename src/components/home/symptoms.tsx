"use client";

import Link from "next/link";
import { useState } from "react";
import { bookHref } from "@/config/site";
import { symptoms } from "@/content/jobs";
import { Heat } from "@/components/ui/heading";
import { Pick } from "@/components/ui/pick";

export function Symptoms() {
  const [chosen, choose] = useState(0);
  const s = symptoms[chosen];
  return (
    <div className="mt-[clamp(32px,3.4vw,50px)] flex flex-wrap items-stretch gap-x-column gap-y-8">
      <div
        role="group"
        aria-label="What your air conditioner is doing"
        className="min-w-0 flex-[1_1_320px] border-b-2 border-ink"
      >
        {symptoms.map((x, i) => (
          <Pick
            key={x.slug}
            t={85}
            on={i === chosen}
            onPick={() => choose(i)}
            className="min-h-15 py-[17px] text-[clamp(25px,2.5vw,38px)]"
          >
            {x.name}
          </Pick>
        ))}
      </div>
      <div
        aria-live="polite"
        className="on-ink flex min-w-0 flex-[1.35_1_380px] flex-col justify-between gap-7.5 rounded-card bg-ink p-[clamp(26px,3vw,46px)] text-white"
      >
        <div>
          <Heat t={80} as="p" className="text-answer text-balance">
            {s.cause}
          </Heat>
          <p className="mt-3 max-w-[32em]">{s.more}</p>
        </div>
        <div>
          <p className="font-bold">Do this now</p>
          <p className="mt-1 max-w-[32em]">{s.now}</p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-x-9 gap-y-6">
          <div>
            <Heat t={80} as="p" className="text-figure">
              {s.price}
            </Heat>
            <p className="mt-1.5 text-mist">Sample price, {s.time}</p>
          </div>
          <Link href={bookHref(s.slug)} className="go-white">
            Send this to us
          </Link>
        </div>
      </div>
    </div>
  );
}
