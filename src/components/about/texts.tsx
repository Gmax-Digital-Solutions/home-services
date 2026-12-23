"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/config/images";
import { about } from "@/content/about";
import { useNames, Wordmark } from "@/components/demo/company";
import { Heat } from "@/components/ui/heading";
import { Pick } from "@/components/ui/pick";

/** One evening of text messages, a step at a time. */
export function Texts() {
  const { title, text, steps, first } = about.texts;
  const [step, setStep] = useState(first);
  const { fill } = useNames();
  return (
    <div className="flex flex-wrap items-center gap-x-[clamp(32px,6vw,96px)] gap-y-10">
      <div className="min-w-0 flex-[1_1_320px]">
        <Heat as="h2" t={79} className="text-side">
          {title}
        </Heat>
        <p className="mt-6 max-w-[23em] text-lead">{text}</p>
        <div
          role="group"
          aria-label="Steps in the evening"
          className="mt-6 max-w-[430px] border-b-2 border-ink"
        >
          {steps.map((s, i) => (
            <Pick
              key={s.name}
              t={80}
              on={i === step}
              onPick={() => setStep(i)}
              className="min-h-14 py-3.5 text-[26px]"
            >
              <span className="flex-1">{s.name}</span>
              <span>{s.at}</span>
            </Pick>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-[0_1_430px] rounded-[44px] bg-ink p-3.5">
        <div
          aria-live="polite"
          className="flex min-h-[610px] flex-col gap-3 rounded-[32px] bg-white px-4.5 pt-5.5 pb-6.5"
        >
          <p className="mb-1.5 truncate text-center text-[22px]">
            <Wordmark />
          </p>
          {steps[step].messages.map((m) => (
            <div
              key={m.text}
              className={`max-w-[84%] rounded-[20px] px-[17px] py-[13px] text-small ${m.from === "you" ? "self-end bg-ink text-white" : "self-start bg-bubble"}`}
            >
              {m.photo && (
                <Image
                  src={images[m.photo].src}
                  alt={images[m.photo].alt}
                  width={600}
                  height={380}
                  className="mb-2.5 h-47.5 w-full rounded-xl object-cover"
                  style={{ objectPosition: "60% 30%" }}
                />
              )}
              {fill(m.text)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
