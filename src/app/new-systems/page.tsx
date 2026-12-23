import type { Metadata } from "next";
import { newSystems } from "@/content/new-systems";
import { Page } from "@/components/layout/page";
import { CostTool } from "@/components/systems/cost-tool";
import { Closing } from "@/components/ui/closing";
import { Heat } from "@/components/ui/heading";
import { Opening } from "@/components/ui/opening";
import { Photo } from "@/components/ui/photo";
import { Readings } from "@/components/ui/readings";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "New systems", description: newSystems.intro };

/** Light last, so the company's own margin stands out. */
const shades = ["bg-ink", "bg-lift", "bg-mid", "bg-calm", "bg-white"];

export default function NewSystemsPage() {
  const { size, money, day, closing } = newSystems;
  return (
    <Page from={90}>
      <Opening
        t={90}
        lines={newSystems.headline}
        text={newSystems.intro}
        label="Get a written price"
        what="new"
        size="text-[clamp(48px,7.9vw,130px)]"
      />
      <div className="pr-(--edge)">
        <Photo image="street" first className="h-[clamp(320px,46vw,720px)] rounded-r-card" />
      </div>

      <Section id="cost">
        <CostTool />
      </Section>

      <Section>
        <div className="flex flex-wrap items-center gap-x-column gap-y-9">
          <Photo
            image="outdoorUnit"
            sizes="(width < 861px) 90vw, 50vw"
            className="h-[clamp(320px,40vw,620px)] min-w-0 flex-[1.15_1_380px] rounded-card"
          />
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5.5">
            <Heat
              as="h2"
              t={83}
              className="text-[clamp(40px,5vw,78px)] leading-none tracking-[-0.032em]"
            >
              {size.title}
            </Heat>
            <p className="max-w-[25em] text-lead">{size.text}</p>
            <p className="max-w-[28em]">{size.more}</p>
          </div>
        </div>
      </Section>

      <Section>
        <Heat as="h2" t={80} className="text-section">
          {money.title}
        </Heat>
        <div
          aria-hidden="true"
          data-m="fill"
          className="mt-rest flex h-[clamp(90px,11vw,170px)] gap-1 overflow-hidden rounded-3xl"
        >
          {money.split.map((s, i) => (
            <div key={s.name} style={{ flexGrow: s.share }} className={`basis-0 ${shades[i]}`} />
          ))}
        </div>
        <ul className="mt-6.5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-7 gap-y-6">
          {money.split.map((s, i) => (
            <li key={s.name}>
              <p className="flex items-center gap-3">
                <span aria-hidden="true" className={`size-5.5 flex-none rounded-md ${shades[i]}`} />
                <Heat t={79} className="text-[32px] leading-[1.1] tracking-[-0.03em]">
                  {s.share}%
                </Heat>
              </p>
              <p className="mt-2">
                <strong>{s.name}</strong>
                <br />
                {s.text}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-7.5">{money.note}</p>
      </Section>

      <Section>
        <Heat as="h2" t={77} className="text-section">
          {day.title}
        </Heat>
        <Readings items={day.readings} />
        <p className="mt-8.5">{day.note}</p>
      </Section>

      <Closing {...closing} what="new" />
    </Page>
  );
}
