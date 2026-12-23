import Image from "next/image";
import Link from "next/link";
import { images } from "@/config/images";
import { bookHref, dollars, phoneHref, site } from "@/config/site";
import { home } from "@/content/home";
import { HOT } from "@/lib/heat";
import { FixOrReplace } from "@/components/home/fix-or-replace";
import { Symptoms } from "@/components/home/symptoms";
import { Thermostat } from "@/components/home/thermostat";
import { Rail } from "@/components/layout/rail";
import { Heat } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { Readings } from "@/components/ui/readings";
import { Ruled } from "@/components/ui/ruled";
import { Section } from "@/components/ui/section";

export default function Home() {
  const { fan, tonight, doing, door, fix, care, night } = home;
  return (
    <Thermostat>
      <div className="relative">
        <Rail from={HOT} />

        <Section>
          <div className="flex flex-wrap items-end gap-x-[clamp(32px,4.4vw,64px)] gap-y-9">
            <Photo
              image="fan"
              sizes="(width < 861px) 90vw, 55vw"
              className="h-[clamp(340px,46vw,720px)] min-w-0 flex-[1.7_1_460px] rounded-card"
            />
            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-6">
              <Heat
                as="h2"
                t={93}
                className="text-[clamp(38px,4.3vw,68px)] leading-none tracking-[-0.032em]"
              >
                {fan.title}
              </Heat>
              {fan.text.map((text) => (
                <p key={text} className="max-w-[28em] text-lead">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </Section>

        <Section>
          <Heat as="h2" t={90} className="text-section">
            {tonight.title}
          </Heat>
          <Readings items={tonight.readings} />
          <p className="mt-9">{tonight.note}</p>
        </Section>

        <Section id="doing">
          <div className="flex flex-wrap items-end justify-between gap-x-column gap-y-7">
            <Heat as="h2" t={86} className="text-section">
              {doing.title}
            </Heat>
            <p className="max-w-[21em]">{doing.text}</p>
          </div>
          <Symptoms />
        </Section>

        <Section>
          <div className="flex flex-wrap items-stretch gap-x-[clamp(32px,4.4vw,64px)] gap-y-9">
            <div className="flex min-w-0 flex-[1_1_340px] flex-col justify-between gap-10">
              <div>
                <Heat as="h2" t={83} className="text-side">
                  {door.title}
                </Heat>
                <p className="mt-5.5 max-w-[28em] text-lead">{door.text}</p>
              </div>
              <Ruled items={door.promises} t={83} />
            </div>
            <Photo
              image="technician"
              sizes="(width < 861px) 90vw, 50vw"
              className="h-[clamp(460px,62vw,940px)] min-w-0 flex-[1.35_1_420px] rounded-card"
            />
          </div>
        </Section>

        <Section>
          <Heat as="h2" t={80} className="text-section">
            {fix.title}
          </Heat>
          <FixOrReplace />
        </Section>

        <section className="pt-gap pr-(--edge) pb-gap">
          <Photo image="curtains" className="h-[clamp(420px,58vw,900px)] rounded-r-card" />
          <div className="flex flex-wrap items-end justify-between gap-x-column gap-y-6 pt-[clamp(28px,3.2vw,48px)] pl-gutter">
            <div className="min-w-0 flex-[1_1_460px]">
              <Heat
                as="h2"
                t={77}
                className="max-w-[8em] text-[clamp(46px,6.6vw,108px)] leading-none tracking-[-0.032em]"
              >
                {care.title}
              </Heat>
            </div>
            <div className="flex-[0_1_380px]">
              <p>
                {care.text} {dollars(site.prices.plan)} a month, as a sample.
              </p>
              <Link href="/prices#care" className="mt-4 inline-block py-3 link">
                See what’s in the care plan
              </Link>
            </div>
          </div>
        </section>
      </div>

      <section className="on-ink relative min-h-[clamp(640px,62vw,980px)] overflow-hidden bg-ink text-white">
        <Image
          data-m="settle"
          src={images.nightHouse.src}
          alt={images.nightHouse.alt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: images.nightHouse.focus }}
        />
        <div className="relative flex flex-wrap items-start justify-between gap-x-12 gap-y-6 px-gutter py-[clamp(40px,4.4vw,64px)]">
          <Heat
            as="h2"
            t={74}
            className="text-[clamp(58px,9.4vw,156px)] leading-none tracking-[-0.032em]"
          >
            {night.title}
          </Heat>
          <div className="flex flex-[0_1_330px] flex-col items-start gap-5 pt-2.5">
            <p>{night.text}</p>
            <Link href={bookHref()} className="go-white">
              Get someone out today
            </Link>
            <p>
              Or call{" "}
              <a href={phoneHref} className="underline underline-offset-4">
                {site.contact.phone}
              </a>
            </p>
          </div>
        </div>
      </section>
    </Thermostat>
  );
}
