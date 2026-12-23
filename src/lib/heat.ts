import type { CSSProperties } from "react";

/**
 * The idea behind the whole site: a page is a thermometer. It opens at its own temperature
 * and cools to 74° at the bottom. Colour and the width of the headings both follow it.
 */
export const HOT = 96;
export const COOL = 74;

const stops = [96, 92, 86, 80, 74] as const;
const swatch = (stop: (typeof stops)[number]) => `var(--c-at${stop})`;

/** The page's colour at a temperature, mixed from the two nearest in the palette. */
export function colorAt(t: number) {
  const i = stops.findIndex((stop) => t >= stop);
  if (i === 0) return swatch(HOT);
  if (i < 0) return swatch(COOL);
  if (stops[i] === t) return swatch(stops[i]);
  const hotter = stops[i - 1];
  const share = ((t - stops[i]) / (hotter - stops[i])) * 100;
  return `color-mix(in oklab, ${swatch(hotter)} ${share.toFixed(1)}%, ${swatch(stops[i])})`;
}

/** The fade down a page that opens at `from`. */
export function cooling(from: number) {
  const points = [from, ...stops.filter((stop) => stop < from)];
  const place = (t: number) => (4 + ((from - t) / (from - COOL)) * 94).toFixed(1);
  return `linear-gradient(in oklab, ${points.map((t) => `${colorAt(t)} ${place(t)}%`).join(", ")})`;
}

/** Headings swell in the heat: wide at 96°, narrow and a little heavier at 74°. */
export function typeAt(t: number): CSSProperties {
  const heat = (t - COOL) / (HOT - COOL);
  return { fontStretch: `${Math.round(76 + heat * 42)}%`, fontWeight: Math.round(690 - heat * 90) };
}
