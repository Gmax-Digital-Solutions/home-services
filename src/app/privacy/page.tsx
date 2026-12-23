import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { privacy } from "@/content/privacy";
import { cooling } from "@/lib/heat";
import { Header } from "@/components/layout/header";
import { Heat } from "@/components/ui/heading";
import { Ruled } from "@/components/ui/ruled";
import { columns } from "@/components/ui/section";

export const metadata: Metadata = { title: "Privacy", description: privacy.intro };

export default function PrivacyPage() {
  return (
    <div style={{ backgroundImage: cooling(80) }}>
      <Header />
      <main id="main" className="px-gutter pt-[clamp(24px,3.4vw,52px)] pb-gap">
        <Heat
          as="h1"
          t={78}
          className="max-w-[10em] text-[clamp(46px,6.8vw,112px)] leading-none tracking-[-0.032em]"
        >
          {privacy.headline}
        </Heat>
        <div className={`mt-[clamp(30px,3.6vw,56px)] ${columns}`}>
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4.5">
            <p className="max-w-[20em] text-lead">{privacy.intro}</p>
            {isDemo && <p className="max-w-[24em]">{privacy.note}</p>}
            <p>{privacy.updated}</p>
          </div>
          <div className="min-w-0 flex-[1.7_1_420px]">
            <Ruled items={privacy.sections} t={77} />
          </div>
        </div>
      </main>
    </div>
  );
}
