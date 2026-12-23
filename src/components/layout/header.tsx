"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bookHref, phoneHref, site } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { Menu } from "./menu";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="relative z-3 flex items-center justify-between gap-6 px-gutter py-5">
      <span className="flex min-w-0 flex-wrap items-baseline gap-x-3">
        <Link href="/" className="max-w-full truncate py-1.5 text-[28px] leading-[1.2]">
          <Wordmark />
        </Link>
        <a
          href={phoneHref}
          className="py-1.5 text-small font-medium hover:underline max-nav:hidden"
        >
          {site.contact.phone}
        </a>
      </span>
      <nav
        aria-label="Main"
        className="flex shrink-0 items-center gap-[clamp(18px,2.2vw,32px)] text-small font-medium max-nav:hidden"
      >
        {site.nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={pathname === l.href ? "page" : undefined}
            className="py-3 decoration-3 underline-offset-8 hover:underline aria-[current]:underline"
          >
            {l.label}
          </Link>
        ))}
        <Link href={bookHref()} className="go px-5 py-3.5 whitespace-nowrap">
          {site.booking.label}
        </Link>
      </nav>
      <Menu />
    </header>
  );
}
