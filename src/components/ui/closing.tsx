import Link from "next/link";
import { bookHref } from "@/config/site";
import { Heat } from "./heading";
import { Section } from "./section";

type Props = { title: string; text: string; label?: string; what?: string };

/** The last thing on each page: one line and one button. */
export function Closing({ title, text, label = "Get someone out today", what }: Props) {
  return (
    <Section className="py-gap">
      <div className="flex flex-wrap items-end justify-between gap-x-column gap-y-7">
        <div className="min-w-0 flex-[1_1_460px]">
          <Heat as="h2" t={75} className="max-w-[8em] text-closing">
            {title}
          </Heat>
        </div>
        <div className="flex flex-[0_1_340px] flex-col items-start gap-5">
          <p>{text}</p>
          <Link href={bookHref(what)} className="go">
            {label}
          </Link>
        </div>
      </div>
    </Section>
  );
}
