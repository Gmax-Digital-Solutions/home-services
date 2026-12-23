import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one company to the next.
 * The wording of each page lives in src/content, photos in src/config/images.ts,
 * and colours in src/config/palettes.ts.
 */
export const site = {
  name: "Seventy-four",
  /** The logo is the name in text. The degree sign belongs to this made-up company. */
  wordmark: "Seventy-four°",
  description:
    "Air conditioning repair, care and new systems in and around Orlando, Florida. Tell us what it’s doing and we’ll give you a one-hour window.",
  palette: "pool" as PaletteId,

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(407) 555-0174",
    email: "hello@example.com",
    street: "[Street address]",
    city: "Orlando",
    state: "FL",
    /** When somebody answers the phone. */
    hours: "7 am to 10 pm",
  },

  /** Florida wants a contractor's licence number in every advertisement, websites included. */
  license: "State license CAC[number]",

  /** Prices that appear in more than one place. Dollars. All samples. */
  prices: {
    /** Coming out to look. It comes off the bill if the repair goes ahead. */
    visit: 89,
    /** The care plan, per month, and what it takes off repairs. */
    plan: 18,
    planDiscount: 10,
  },

  /** The booking page. */
  booking: {
    label: "Get someone out",
    /** Already use Housecall Pro, Jobber or similar? Paste the link and every button goes there. */
    url: "",
    /** One-hour windows, by starting hour on a 24-hour clock. */
    windows: [8, 11, 14, 17, 20],
    /** How many hours ahead of a window people can still book it. */
    notice: 1,
    timeZone: "America/New_York",
  },

  /** Shown across the top of the page. */
  nav: [
    { label: "Repairs", href: "/repairs" },
    { label: "New systems", href: "/new-systems" },
    { label: "Prices", href: "/prices" },
    { label: "Who we are", href: "/about" },
  ],

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX Digital Solutions", short: "GMAX", url: "https://gmaxdigitals.com" },
};

/** The booking page, with an answer already picked if you pass one: bookHref("ice"). */
export const bookHref = (what?: string) =>
  site.booking.url || (what ? `/book?what=${what}` : "/book");
export const phoneHref = `tel:+1${site.contact.phone.replace(/\D/g, "")}`;
export const emailHref = `mailto:${site.contact.email}`;
export const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
