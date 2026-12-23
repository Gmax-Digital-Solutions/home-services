import type { Metadata } from "next";
import { about } from "@/content/about";
import { Page } from "@/components/layout/page";
import { Texts } from "@/components/about/texts";
import { Towns } from "@/components/about/towns";
import { Closing } from "@/components/ui/closing";
import { Heat } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { columns, Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Who we are",
  description: "Who answers the phone, who comes to your door, and how they’re paid.",
};

export default function AboutPage() {
  const { why, paid, team, area, closing } = about;
  return (
    <Page from={82}>
      <Section className="pt-[clamp(24px,3.4vw,52px)]">
        <Heat
          as="h1"
          t={82}
          className="max-w-[12em] text-[clamp(44px,6.4vw,106px)] leading-none tracking-[-0.032em]"
        >
          {about.headline}
        </Heat>
      </Section>
      <div className="pt-[clamp(28px,3.4vw,52px)] pr-(--edge)">
        <Photo image="electricalBox" first className="h-[clamp(320px,50vw,790px)] rounded-r-card" />
      </div>

      <Section>
        <div className={columns}>
          <div className="min-w-0 flex-[1_1_380px]">
            <Heat as="h2" t={80} className="text-side">
              {/* Keeps a name like seventy-four on one line. */}
              {why.title.split(" ").map((word, i) => (
                <span key={i} className="inline-block">
                  {word}
                  {i < why.title.split(" ").length - 1 && <>&nbsp;</>}
                </span>
              ))}
            </Heat>
          </div>
          <div className="flex min-w-0 flex-[1.1_1_380px] flex-col gap-5">
            <p className="max-w-[30em] text-lead">{why.text}</p>
            <p className="max-w-[31em]">{why.more}</p>
          </div>
        </div>
      </Section>

      <Section>
        <Texts />
      </Section>

      <Section>
        <Heat as="h2" t={77} className="text-section">
          {paid.title}
        </Heat>
        <ul className="mt-rest grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-x-[clamp(28px,4vw,60px)] gap-y-8.5">
          {paid.items.map((item) => (
            <li key={item.title} className="border-t-2 border-ink pt-4.5">
              <Heat
                as="h3"
                t={77}
                className="text-[clamp(28px,2.7vw,40px)] leading-[1.1] tracking-[-0.02em]"
              >
                {item.title}
              </Heat>
              <p className="mt-2.5 max-w-[26em]">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-x-15 gap-y-6">
          <Heat as="h2" t={76} className="text-section">
            {team.title}
          </Heat>
          <p className="max-w-[24em]">{team.text}</p>
        </div>
        <ul className="mt-rest grid grid-cols-[repeat(auto-fit,minmax(min(100%,140px),1fr))] gap-x-[clamp(16px,2vw,28px)] gap-y-7">
          {team.people.map((person, i) => (
            <li key={i}>
              {person.photo ? (
                <Photo
                  image={person.photo}
                  sizes="(width < 861px) 45vw, 22vw"
                  className="aspect-4/5 rounded-3xl"
                />
              ) : (
                <div className="flex aspect-4/5 items-center justify-center rounded-3xl bg-white/50 p-3 text-center">
                  Photo of {person.who}
                </div>
              )}
              <Heat as="h3" t={76} className="mt-3.5 block text-title">
                {person.name}
              </Heat>
              <p>{person.role}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className={columns}>
          <div className="min-w-0 flex-[1_1_340px]">
            <Heat as="h2" t={75} className="text-side">
              {area.title}
            </Heat>
          </div>
          <div className="min-w-0 flex-[1.2_1_400px]">
            <Towns />
          </div>
        </div>
      </Section>

      <Closing {...closing} />
    </Page>
  );
}
