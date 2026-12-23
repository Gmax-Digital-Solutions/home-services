import type { CSSProperties } from "react";
import { Heat } from "./heading";

export type Reading = {
  at: string;
  temp: number;
  text: string;
  /** How far down the reading hangs on a wide screen, in pixels. The cooler, the lower. */
  drop: number;
};

/**
 * A few hours told as temperatures. The numbers start together and each stops at its own
 * hour (see "fall" in motion.tsx). Screen readers get the finished numbers.
 */
export function Readings({ items }: { items: Reading[] }) {
  return (
    <ol data-m="fall" className="mt-rest grid gap-x-[clamp(18px,2vw,30px)] gap-y-7 nav:grid-cols-5">
      {items.map((r) => (
        <li
          key={r.at}
          data-temp={r.temp}
          style={{ "--drop": `${r.drop}px` } as CSSProperties}
          className="grid grid-cols-[128px_1fr] items-start gap-4.5 nav:flex nav:flex-col nav:gap-3.5 nav:pt-(--drop)"
        >
          <p className="text-reading">
            <span className="sr-only">{r.temp}°</span>
            <span aria-hidden="true">
              <Heat t={r.temp}>{`${r.temp}°`}</Heat>
            </span>
          </p>
          <div>
            <p className="font-bold">{r.at}</p>
            <p className="mt-1 max-w-[17em]">{r.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
