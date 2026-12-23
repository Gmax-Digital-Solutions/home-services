"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { bookHref, phoneHref, site } from "@/config/site";
import { typeAt } from "@/lib/heat";
import { Wordmark } from "@/components/demo/company";
import { useSwap } from "@/components/motion/use-swap";

/** The full-screen menu on phones and small tablets. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const links = useSwap<HTMLElement>(open);
  const close = () => dialog.current?.close();
  const button = "min-h-12 text-small font-semibold";

  return (
    <div className="shrink-0 nav:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className={button}
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent=""
        onClose={() => setOpen(false)}
        className="menu on-ink m-0 h-dvh w-screen overflow-y-auto bg-ink px-gutter py-5 text-white"
      >
        <div className="flex items-center justify-between gap-6">
          <span className="min-w-0 truncate py-1.5 text-[28px] leading-[1.2]">
            <Wordmark />
          </span>
          <button type="button" onClick={close} className={button}>
            Close
          </button>
        </div>
        <nav
          ref={links}
          aria-label="Menu"
          style={typeAt(78)}
          className="mt-[min(44px,5vh)] flex flex-col font-wide text-[44px] leading-[1.1] tracking-[-0.03em]"
        >
          {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
            <Link key={l.href} href={l.href} onClick={close} className="py-[11px]">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10">
          <Link href={bookHref()} onClick={close} className="go-white">
            {site.booking.label}
          </Link>
          <p className="mt-5.5">
            Or call{" "}
            <a href={phoneHref} className="underline underline-offset-4">
              {site.contact.phone}
            </a>
            , {site.contact.hours}
          </p>
        </div>
      </dialog>
    </div>
  );
}
