# Seventy-four: demo air conditioning website by GMAX Digital Solutions

Seventy-four is a **made-up** air conditioning company in Orlando. This is a portfolio demo of a
website for Florida home service companies, built so it can become a real one by editing a few
files.

> **All content is sample data.** Prices, times, promises and contact details are invented, and
> the photos are from Unsplash. The footer says so, and search engines are kept out.

## The idea

The page is a thermometer. It opens at 96° and cools to 74° by the time you reach the bottom:
the color, the photos and the width of the headings all follow that one number, and a scale down
the right edge reads it out. Each page opens at its own temperature. It all comes from
`src/lib/heat.ts`.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3040>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                                    | Edit                     |
| -------------------------------------------- | ------------------------ |
| Name, license, phone, hours, booking windows | `src/config/site.ts`     |
| Colors                                       | `src/config/palettes.ts` |
| Photos                                       | `src/config/images.ts`   |
| Prices                                       | `src/content/prices.ts`  |
| What can go wrong, and what to do about it   | `src/content/jobs.ts`    |
| Wording of every other page                  | `src/content/*.ts`       |

## The interactive parts

- **The dial** (home): turn it down and the photo, the page and the headline cool with it.
- **What's it doing?** (home): six problems, what each usually is, and what to do now. "Send this
  to us" opens the booking page with that problem already picked.
- **Fix it, or replace it?** (home): the system's age and the repair quote give an honest answer.
- **Where it breaks** (repairs): a cutaway house with seven parts to pick.
- **What would yours cost?** (new systems): three systems, priced by house size, in full or by
  the month.
- **The price list** (prices): a switch shows what the care plan does to every price.
- **Text messages and towns** (who we are): one evening, a step at a time, and driving times.
- **Booking:** every answer cools the page. Windows that have already gone by in Florida are left
  out, and the server checks everything again.

## Motion

Headings arrive swollen by the heat and tighten, readings fall together, the fan turns, and the
page glides as you scroll. Everything stops within five seconds, and visitors who ask their
device for less motion get none of it. See `src/components/motion`.

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their company's name and city and switch colors.
It changes only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?company=Bay+Air&city=Tampa&palette=navy
```

`palette` is `pool`, `navy`, `palm` or `dusk`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP, Lenis
smooth scroll, Zod, and Resend for optional email. Vitest and ESLint for checks. There is no
database.

| Command             | What it does                                                        |
| ------------------- | ------------------------------------------------------------------- |
| `npm run dev`       | Runs the site while you edit                                        |
| `npm test`          | Checks colors, photos, prices, both calculators, times and the form |
| `npm run typecheck` | Catches mistakes in the config and content files                    |
| `npm run lint`      | Code checks                                                         |
| `npm run build`     | Builds the live version                                             |

## Credits

Photos: see [CREDITS.md](CREDITS.md). Anybody and Atkinson Hyperlegible Next are used under the
SIL Open Font License (`src/fonts`).
