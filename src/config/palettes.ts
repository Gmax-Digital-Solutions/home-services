/**
 * Colour sets. Every page starts hot and cools down, so each set needs five temperatures as
 * well as its dark colour. Pick one in site.ts, or copy a block here and change the values.
 * Keep the hot end orange or gold: it has to meet the light in the first photo.
 * `npm test` checks that every pairing the site uses stays readable (WCAG AA).
 */
export type Palette = {
  label: string;
  /** All text, the buttons, and the dark panels. */
  ink: string;
  /** A button under the mouse. */
  lift: string;
  /** Two steps between ink and mist, for lines on dark panels and the money bar. */
  mid: string;
  calm: string;
  /** Quieter text on ink. */
  mist: string;
  /** A white button under the mouse. */
  breeze: string;
  /** The company's text messages. */
  bubble: string;
  /** The page itself, by temperature. */
  at96: string;
  at92: string;
  at86: string;
  at80: string;
  at74: string;
};

const sets = {
  pool: {
    label: "Pool",
    ink: "#0B2A3A",
    lift: "#17506B",
    mid: "#3E7F98",
    calm: "#7FB2C2",
    mist: "#C5DAE0",
    breeze: "#BFE3E2",
    bubble: "#E3EEF0",
    at96: "#F9B27C",
    at92: "#FBCB9C",
    at86: "#F3EADB",
    at80: "#D5EAE8",
    at74: "#A3D3DC",
  },
  navy: {
    label: "Navy",
    ink: "#12214A",
    lift: "#2A4590",
    mid: "#5674B8",
    calm: "#93ABDB",
    mist: "#CBD6EE",
    breeze: "#C9DAF5",
    bubble: "#E6ECF7",
    at96: "#F9B67C",
    at92: "#FBCD9C",
    at86: "#F3EBDC",
    at80: "#D9E6F4",
    at74: "#ABC9EE",
  },
  palm: {
    label: "Palm",
    ink: "#0E2E24",
    lift: "#1B5A45",
    mid: "#43866F",
    calm: "#86B9A4",
    mist: "#C6DDD2",
    breeze: "#C2E5D3",
    bubble: "#E3F0EA",
    at96: "#F7BA78",
    at92: "#FACF98",
    at86: "#F1ECD6",
    at80: "#D6EBDD",
    at74: "#A6D8BF",
  },
  dusk: {
    label: "Dusk",
    ink: "#2C1838",
    lift: "#57356C",
    mid: "#87649C",
    calm: "#B99BCB",
    mist: "#DDD0E5",
    breeze: "#E3D4EE",
    bubble: "#EFE9F3",
    at96: "#F9B08C",
    at92: "#FBC8AC",
    at86: "#F4E7DF",
    at80: "#E2E2F1",
    at74: "#BFC8EE",
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

const block = (selector: string, palette: Palette) =>
  `${selector}{${Object.entries(palette)
    .filter(([key]) => key !== "label")
    .map(([key, value]) => `--c-${key}:${value}`)
    .join(";")}}`;

/** CSS for the page head: the chosen set, plus the others when the demo panel can switch. */
export function paletteCss(active: PaletteId, includeAll: boolean) {
  const css = [block(":root", palettes[active])];
  if (includeAll)
    css.push(...paletteIds.map((id) => block(`:root[data-palette="${id}"]`, palettes[id])));
  return css.join("");
}
