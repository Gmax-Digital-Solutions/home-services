/**
 * Every photo on the site. To swap one, put the new file in public/images and change
 * `src`, then update `alt` to describe what is in it. `focus` is the point that stays
 * in view when the photo is cropped (across, then down). Credits are in CREDITS.md.
 */
export type SitePhoto = { src: string; alt: string; focus: string };

export const images = {
  /** The first screen at 96°. The page's hot colour is taken from its haze. */
  heat: {
    src: "/images/heat.jpg",
    alt: "Palm fronds against a hazy orange sun",
    focus: "38% 0%",
  },
  /** The first screen at 74°, and the page after booking. */
  coolBedroom: {
    src: "/images/cool-bedroom.jpg",
    alt: "A woman asleep under pale blankets in a cool bedroom",
    focus: "76% 50%",
  },
  fan: {
    src: "/images/fan.jpg",
    alt: "A gold desk fan in front of a leather sofa in a hot, sunlit room",
    focus: "30% 50%",
  },
  technician: {
    src: "/images/technician.jpg",
    alt: "A technician in a bright blue shirt reading gauges beside an outdoor unit",
    focus: "60% 32%",
  },
  curtains: {
    src: "/images/curtains.jpg",
    alt: "Sun on a pool, seen through sheer curtains from a dark, cool bedroom",
    focus: "70% 50%",
  },
  nightHouse: {
    src: "/images/night-house.jpg",
    alt: "A house at night with its windows lit",
    focus: "48% 100%",
  },
  gaugeHose: {
    src: "/images/gauge-hose.jpg",
    alt: "Two hands connecting a gauge hose to the copper pipes of an outdoor unit",
    focus: "50% 60%",
  },
  asleep: {
    src: "/images/asleep.jpg",
    alt: "A man asleep under a patterned blue blanket beside a bright window",
    focus: "60% 40%",
  },
  street: {
    src: "/images/street.jpg",
    alt: "A quiet Florida street of tiled roofs and palms under a big blue sky",
    focus: "70% 75%",
  },
  outdoorUnit: {
    src: "/images/outdoor-unit.jpg",
    alt: "A close view of the fan and grille of an outdoor unit",
    focus: "70% 50%",
  },
  dog: {
    src: "/images/dog.jpg",
    alt: "A shaggy dog asleep in a patch of sun on a wooden floor",
    focus: "50% 55%",
  },
  electricalBox: {
    src: "/images/electrical-box.jpg",
    alt: "A technician in a blue hoodie and cap working at an electrical box on the side of a house",
    focus: "35% 45%",
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
