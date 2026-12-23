import type { Metadata } from "next";
import { repairs } from "@/content/repairs";
import { Page } from "@/components/layout/page";
import { House } from "@/components/repairs/house";
import { Closing } from "@/components/ui/closing";
import { Heat } from "@/components/ui/heading";
import { Opening } from "@/components/ui/opening";
import { Photo } from "@/components/ui/photo";
import { Ruled } from "@/components/ui/ruled";
import { columns, Section } from "@/components/ui/section";

export const metadata: Metadata = { title: "Repairs", description: repairs.intro };

export default function RepairsPage() {
  const { where, free, visit, sundays, closing } = repairs;
  return (
    <Page from={95}>
      <Opening
        t={95}
        lines={repairs.headline}
        text={repairs.intro}
        label="Get someone out today"
        size="text-[clamp(48px,7.3vw,122px)]"
      />
      <Section className="">
        <Photo image="gaugeHose" first className="h-[clamp(320px,47vw,740px)] rounded-card" />
      </Section>

      <Section id="parts">
        <div className="flex flex-wrap items-end justify-between gap-x-15 gap-y-6">
          <Heat as="h2" t={90} className="text-section">
            {where.title}
          </Heat>
          <p className="max-w-[23em]">{where.text}</p>
        </div>
        <House />
      </Section>

      <Section>
        <div className={columns}>
          <div className="min-w-0 flex-[1_1_340px]">
            <Heat as="h2" t={85} className="text-side">
              {free.title}
            </Heat>
            <p className="mt-5.5 max-w-[22em] text-lead">{free.text}</p>
          </div>
          <div className="min-w-0 flex-[1.35_1_420px]">
            <Ruled items={free.checks} t={85} />
          </div>
        </div>
      </Section>

      <Section>
        <Heat as="h2" t={81} className="text-section">
          {visit.title}
        </Heat>
        <ol className="mt-rest grid gap-x-[clamp(20px,2.4vw,36px)] gap-y-5.5 nav:grid-cols-4">
          {visit.steps.map((s) => (
            <li key={s.at} className="border-t-2 border-ink pt-4.5">
              <Heat
                as="p"
                t={80}
                className="text-[clamp(40px,4.4vw,70px)] leading-none tracking-[-0.04em]"
              >
                {s.at}
              </Heat>
              <p className="mt-3.5 max-w-[17em]">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8.5 max-w-[44em]">{visit.note}</p>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center gap-x-column gap-y-7">
          <Photo
            image="asleep"
            sizes="(width < 861px) 90vw, 50vw"
            className="h-[clamp(300px,36vw,560px)] min-w-0 flex-[1.3_1_420px] rounded-card"
          />
          <div className="min-w-0 flex-[1_1_300px]">
            <Heat as="h2" t={77} className="text-small-side">
              {sundays.title}
            </Heat>
            <p className="mt-5 max-w-[24em] text-lead">{sundays.text}</p>
          </div>
        </div>
      </Section>

      <Closing {...closing} />
    </Page>
  );
}
