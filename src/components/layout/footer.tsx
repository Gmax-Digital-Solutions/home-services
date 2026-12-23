import Link from "next/link";
import { isDemo } from "@/config/env";
import { phoneHref, site } from "@/config/site";
import { CompanyCity, CompanyName, DemoNote, Wordmark } from "@/components/demo/company";

export function Footer() {
  return (
    <footer className="on-ink bg-ink px-gutter pt-[clamp(40px,4.4vw,64px)] pb-24 text-white">
      <div className="flex flex-wrap items-start justify-between gap-x-[clamp(40px,6vw,96px)] gap-y-5.5">
        <div className="min-w-0 flex-[1_1_280px]">
          <p className="py-1.5 text-[34px] leading-[1.2]">
            <Wordmark />
          </p>
          <p className="mt-2 max-w-[24em]">
            Air conditioning repair, care and new systems for homes in and around <CompanyCity />.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 max-nav:w-full nav:flex nav:flex-col">
          {site.nav.map((l) => (
            <Link key={l.href} href={l.href} className="py-2.25 underline-offset-4 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <address className="flex flex-[0_1_300px] flex-col gap-2.5 pt-2.25 not-italic">
          <p>
            <a href={phoneHref} className="underline underline-offset-4 hover:text-mist">
              {site.contact.phone}
            </a>
            <br />
            Every day, {site.contact.hours}
          </p>
          <p>
            {site.contact.street}, <CompanyCity withState />
            <br />
            {site.license}
          </p>
        </address>
      </div>
      <p className="mt-12 max-w-[62em] text-fine text-mist">
        {isDemo ? (
          <DemoNote />
        ) : (
          <>
            © {new Date().getFullYear()} <CompanyName />.
          </>
        )}{" "}
        <Link href="/privacy" className="text-white underline underline-offset-4">
          Privacy
        </Link>
      </p>
    </footer>
  );
}
