import Link from "next/link";
import { bookHref } from "@/config/site";
import { typeAt } from "@/lib/heat";
import { Lines } from "./heading";
import { Section } from "./section";

type Props = {
  t: number;
  lines: string[];
  text: string;
  label: string;
  what?: string;
  size: string;
};

/** The top of the Repairs and New systems pages. */
export function Opening({ t, lines, text, label, what, size }: Props) {
  return (
    <Section className="pt-[clamp(24px,3.4vw,52px)] pb-rest">
      <h1 data-m="rise" className={`leading-none tracking-[-0.032em] ${size}`} style={typeAt(t)}>
        <Lines lines={lines} />
      </h1>
      <div className="mt-[clamp(22px,2.4vw,36px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <p className="max-w-[28em] text-lead">{text}</p>
        <Link href={bookHref(what)} className="go">
          {label}
        </Link>
      </div>
    </Section>
  );
}
