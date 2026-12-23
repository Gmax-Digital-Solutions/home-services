import type { Metadata } from "next";
import Link from "next/link";
import { bookHref, dollars, site } from "@/config/site";
import { prices } from "@/content/prices";
import { Page } from "@/components/layout/page";
import { PriceList } from "@/components/prices/price-list";
import { Closing } from "@/components/ui/closing";
import { Heat } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { Ruled } from "@/components/ui/ruled";
import { columns, Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Prices",
  description: "What a visit, a repair, the care plan and a new system cost.",
};

export default function PricesPage() {
  const { care, never, closing } = prices;
  return (
    <Page from={86}>
      <Section className="pt-[clamp(24px,3.4vw,52px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-15 gap-y-7">
          <div className="min-w-0 flex-[1_1_520px]">
            <Heat
              as="h1"
              t={86}
              className="max-w-[8em] text-[clamp(50px,7.9vw,130px)] leading-none tracking-[-0.032em]"
            >
              {prices.headline}
            </Heat>
          </div>
          <p className="max-w-[22em] flex-[0_1_350px] text-lead">{prices.intro}</p>
        </div>
      </Section>

      <Section id="list" className="pt-[clamp(40px,4.4vw,64px)]">
        <PriceList />
      </Section>

      <section id="care" className="pt-gap pr-(--edge)">
        <Photo image="dog" className="h-[clamp(340px,52vw,820px)] rounded-r-card" />
        <div className={`${columns} pt-[clamp(28px,3.2vw,48px)] pl-gutter`}>
          <div className="flex min-w-0 flex-[1_1_320px] flex-col items-start gap-5">
            <Heat
              as="h2"
              t={79}
              className="text-[clamp(46px,6.2vw,100px)] leading-none tracking-[-0.032em]"
            >
              {care.title}
            </Heat>
            <p>
              <Heat t={79} className="text-answer">
                {`${dollars(site.prices.plan)} a month`}
              </Heat>
              <br />
              {care.note}
            </p>
            <Link href={bookHref("plan")} className="go">
              {care.label}
            </Link>
          </div>
          <div className="min-w-0 flex-[1.3_1_400px]">
            <Ruled items={care.points} t={79} />
          </div>
        </div>
      </section>

      <Section>
        <Heat as="h2" t={76} className="text-side">
          {never.title}
        </Heat>
        <ul className="mt-rest grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-x-8 gap-y-6.5">
          {never.items.map((item) => (
            <li key={item.title} className="border-t-2 border-ink pt-4">
              <Heat as="h3" t={76} className="text-title">
                {item.title}
              </Heat>
              <p className="mt-1.5">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Closing {...closing} />
    </Page>
  );
}
