import type { CSSProperties } from "react";
import { COOL } from "@/lib/heat";
import { Marker } from "./marker";

/** The scale down the right edge. Decoration, so screen readers skip it. */
export function Rail({ from }: { from: number }) {
  const degrees = from - COOL;
  const labels = Array.from({ length: degrees - 1 }, (_, i) => from - i - 1).filter(
    (t) => t % 2 === 0,
  );
  return (
    <div
      aria-hidden="true"
      style={{ "--degrees": degrees } as CSSProperties}
      className="pointer-events-none absolute inset-y-0 right-0 w-9 font-wide text-[14px] leading-none font-semibold font-stretch-[90%] nav:w-21 nav:text-[17px]"
    >
      <div className="scale absolute inset-0">
        {labels.map((t) => (
          <span
            key={t}
            className="absolute right-3.5 -translate-y-1/2 nav:right-10.5"
            style={{ top: `${((from - t) / degrees) * 100}%` }}
          >
            {t}
          </span>
        ))}
        <span className="absolute right-10.5 bottom-0 max-nav:hidden">{COOL}</span>
      </div>
      <Marker from={from} />
    </div>
  );
}
