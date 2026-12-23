/**
 * What an air conditioner can be doing. Used by the tool on the home page and by the booking
 * form, so a problem somebody picks on one is already picked on the other.
 */
export const symptoms = [
  {
    slug: "warm",
    name: "Blowing warm air",
    cause: "Usually a small part called a capacitor.",
    more: "It gives the outdoor fan its push to start. It can also be a dirty coil or low refrigerant, and we check all three.",
    now: "Make sure the thermostat says cool, not fan. If you can see ice on the pipes, switch it off.",
    price: "$180 to $420",
    time: "done in one visit",
    /** The shorter advice on the booking page. */
    tip: "Check the thermostat says cool. If you can see ice on the pipes, switch it off.",
  },
  {
    slug: "dripping",
    name: "Dripping water",
    cause: "Usually a blocked drain line.",
    more: "Your AC pulls gallons of water out of the air every day. Algae grows in the drain, and the water comes inside.",
    now: "Turn it off at the thermostat and put a towel down. That stops the drip.",
    price: "$120 to $260",
    time: "done in one visit",
    tip: "Turn it off at the thermostat and put a towel down.",
  },
  {
    slug: "dead",
    name: "Not turning on",
    cause: "Often a tripped breaker or a full drain pan.",
    more: "Many systems switch themselves off when the pan fills, to save your ceiling. It can also be the thermostat.",
    now: "Reset the breaker once. If it trips again, leave it off and call us.",
    price: "$90 to $380",
    time: "done in one visit",
    tip: "Reset the breaker once. If it trips again, leave it off.",
  },
  {
    slug: "ice",
    name: "Ice on the pipes",
    cause: "Not enough air, or not enough refrigerant.",
    more: "A clogged filter is the kind one. A refrigerant leak is the other, and we find it before we top anything up.",
    now: "Turn cooling off and the fan on. It needs a few hours to thaw before we can test it.",
    price: "$150 to $900",
    time: "one or two visits",
    tip: "Turn cooling off and the fan on, so it can thaw before we arrive.",
  },
  {
    slug: "noise",
    name: "Making a noise",
    cause: "A motor or a loose part.",
    more: "Buzzing is often electrical. Grinding or screeching is usually a bearing, and it gets worse quickly.",
    now: "Switch it off. Running it can turn a small repair into a large one.",
    price: "$160 to $750",
    time: "done in one visit",
    tip: "Switch it off. Running it can make the damage worse.",
  },
  {
    slug: "burning",
    name: "Smelling of burning",
    cause: "Something is overheating.",
    more: "It may be a motor or a wire. Either way, it shouldn’t run again until someone has looked.",
    now: "Turn it off at the breaker. If you see smoke or flames, get out and call 911 first.",
    price: "$150 to $800",
    time: "we come to these first",
    tip: "Turn it off at the breaker now. If you see smoke or flames, get out and call 911.",
  },
] as const;

/** Other reasons to book. `cost` replaces the visit fee. */
export const otherJobs = [
  {
    slug: "new",
    name: "I want a new one",
    tip: "Nothing to do. We’ll measure the house and leave you a written price.",
    cost: "Free, with a written price",
  },
  {
    slug: "plan",
    name: "Start the care plan",
    tip: "Nothing to do. Your first visit is a full clean and check.",
    cost: "plan",
  },
] as const;

export const jobs: readonly { slug: string; name: string; tip: string; cost?: string }[] = [
  ...symptoms,
  ...otherJobs,
];
export const jobSlugs = jobs.map((j) => j.slug);
export const findJob = (slug: string | null | undefined) => jobs.find((j) => j.slug === slug);
