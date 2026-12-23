"use client";

import Link from "next/link";
import { useState } from "react";
import { dollars } from "@/config/site";
import { home } from "@/content/home";
import { advise } from "@/lib/advice";
import { Heat } from "@/components/ui/heading";
import { Slider } from "@/components/ui/slider";

export function FixOrReplace() {
  const [age, setAge] = useState(12);
  const [quote, setQuote] = useState(900);
  const answer = home.fix.verdicts[advise(age, quote)];
  return (
    <div className="mt-rest flex flex-wrap items-end gap-x-column gap-y-9">
      <div className="flex min-w-0 flex-[1.25_1_400px] flex-col gap-6.5">
        <Slider
          label="How old is it?"
          t={80}
          min={1}
          max={25}
          value={age}
          onChange={setAge}
          text={age === 1 ? "1 year" : `${age} years`}
        />
        <Slider
          label="What’s the repair quote?"
          t={80}
          min={100}
          max={4000}
          step={50}
          value={quote}
          onChange={setQuote}
          text={dollars(quote)}
        />
      </div>
      <div aria-live="polite" className="min-w-0 flex-[1_1_340px]">
        <Heat
          t={78}
          as="p"
          className="text-[clamp(54px,6.6vw,106px)] leading-[0.96] tracking-[-0.04em]"
        >
          {answer.title}
        </Heat>
        <p className="mt-3.5 min-h-[4.5em] max-w-[27em]">{answer.text}</p>
        <Link href="/new-systems" className="mt-3.5 inline-block py-3 link">
          What a new system costs
        </Link>
      </div>
    </div>
  );
}
