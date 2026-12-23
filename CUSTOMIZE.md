# Customizing this site for a company

Work down this list. Save a file and the running site updates by itself.

## 1. The company (`src/config/site.ts`)

Name, license number, phone, address, hours and menu links. `wordmark` is the name as the logo
shows it, so take the degree sign off unless the client's name has one.

`prices` holds the visit fee and the care plan, which appear on several pages.

**Booking:** `windows` are the one-hour slots on offer, and `notice` is how late people can still
book one. Already using Housecall Pro, Jobber or similar? Paste the link into `booking.url` and
every button goes there.

Without that link, a booking arrives as an email. Nothing checks whether a technician is free, so
**somebody has to confirm each one**. Change "You're booked" in `src/content/book.ts` if the
client wants to promise less.

## 2. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `pool`, `navy`, `palm` or `dusk`. For the client's own brand, copy a
block, rename it and change the values. Put the brand's darkest color in `ink`, and keep the hot
end orange or gold so it meets the light in the first photo. Then run `npm test`: it fails if any
text would be hard to read.

## 3. Logo and typeface

The logo is the company's name in text. To use an image, change `Wordmark` in
`src/components/demo/company.tsx`; the header, menu and footer all use it. The browser tab icon is
`src/app/icon.svg`.

For another typeface, put a `.woff2` file in `src/fonts` and point to it in `src/app/layout.tsx`.
Headings change width with the temperature, so that one needs a width axis.

## 4. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, and describe the picture in `alt`. If the
important part gets cropped, adjust `focus`. Use photos at least 2000 pixels wide.

**The team** is in `src/content/about.ts`. Add each photo to `images.ts`, then put its name in
`photo`. These matter more than any other picture on the site.

## 5. Prices and advice

- `src/content/prices.ts`: every line on the price page, and what the care plan does to it. If you
  change `planDiscount` in `site.ts`, change the words "Ten percent off repairs" here too.
- `src/content/jobs.ts`: the six problems. The home page and the booking page share them.
- `src/content/repairs.ts`: the seven parts in the drawing.
- `src/content/new-systems.ts`: the three systems, and how the sample price is worked out.
- `src/lib/advice.ts`: the rule behind "Fix it, or replace it?"

Prices are repeated where they help, so search `src/content` for a `$` when they change.

## 6. Another trade

The idea works for any trade that turns a bad evening into a good one, but the words, the drawing
and the photos here are all about air conditioning. For a plumber or a roofer, plan on rewriting
`src/content` and replacing `src/components/repairs/house.tsx`.

## Before a real company goes live

- [ ] Replace every sample: prices, times, towns, phone number and address. Search `src` for
      "sample" and for `[`.
- [ ] Put the license number in `site.ts`. Florida wants a contractor's license number in its
      advertising, websites included.
- [ ] The client confirms every promise: "If it isn't cooling, you don't pay", one-hour windows,
      no after-hours fees, free second opinions, pay by the hour, same-day visits, and a text with a
      name and photo before each visit.
- [ ] A licensed technician reads the advice in `jobs.ts` and `repairs.ts`. People will act on it.
- [ ] Monthly prices need a real lender and rate, and the wording that lender requires.
- [ ] Get written consent wording for text messages from the client's lawyer or texting service.
- [ ] Replace the photos of technicians with the client's own people. See [CREDITS.md](CREDITS.md).
- [ ] A Florida lawyer reviews `src/content/privacy.ts` and the care plan's terms.
- [ ] Set up email with [Resend](https://resend.com) using `.env.example`, then send yourself a
      booking.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes the
      panel and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
