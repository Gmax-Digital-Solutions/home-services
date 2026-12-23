export const repairs = {
  headline: ["Broken at five.", "Running by seven."],
  intro:
    "Most repairs take one visit and one part. We carry the parts that fail most in Florida on every van, so nobody has to come back tomorrow.",

  where: {
    title: "Where it breaks.",
    text: "Seven parts do all the work. Pick one to see what goes wrong with it, and whether you can fix it yourself.",
  },

  free: {
    title: "Try these before you pay us.",
    text: "Four free checks. If one of them works, you’ve saved yourself a visit and we’re happy for you.",
    checks: [
      {
        title: "Change the filter",
        text: "If you can’t see light through it, air can’t get through it either. A new one costs about as much as lunch.",
      },
      {
        title: "Look at the thermostat",
        text: "It should say cool, and be set lower than the room. If the screen is blank, try new batteries.",
      },
      {
        title: "Reset the breaker, once",
        text: "Switch it fully off, then on. If it trips a second time, leave it off. Something is wrong and we need to see it.",
      },
      {
        title: "Clear the outdoor unit",
        text: "Pull back leaves, plants and anything leaning on it. It needs about two feet of clear space to breathe.",
      },
    ],
  },

  visit: {
    title: "What a visit is like.",
    steps: [
      {
        at: "0 min",
        text: "Shoe covers on. You tell us what it’s been doing, and we listen first.",
      },
      {
        at: "15 min",
        text: "We test the whole system, not only the part that failed, and show you what we find.",
      },
      {
        at: "35 min",
        text: "You get the price in writing. Say no and you pay for the visit only.",
      },
      {
        at: "90 min",
        text: "It’s running. We clean up, take the old part with us, and stay until the air is cold.",
      },
    ],
    note: "Sample times. A blocked drain is quicker. A refrigerant leak can take two visits, and we’ll say so before we start.",
  },

  sundays: {
    title: "Sundays cost the same as Tuesdays.",
    text: "Same price at nine at night, too. An AC doesn’t check the calendar before it quits, so we don’t charge you for bad timing.",
  },

  closing: {
    title: "Let’s get it cold.",
    text: "Tell us what it’s doing and pick a time. It takes about a minute.",
  },
};

export type PartId = "thermostat" | "filter" | "handler" | "drain" | "lines" | "outdoor" | "ducts";
export type Part = {
  id: PartId;
  name: string;
  wrong: string;
  what: string;
  you: string;
  price: string;
};

/** The drawing in src/components/repairs/house.tsx has one shape for each `id`. */
export const parts: Part[] = [
  {
    id: "thermostat",
    name: "Thermostat",
    wrong: "It stops talking to the system.",
    what: "This is the switch on the wall. When it fails, everything else can be fine and you still get no cold air.",
    you: "Try new batteries first. If the screen stays blank, call us.",
    price: "$140 to $380",
  },
  {
    id: "filter",
    name: "Filter",
    wrong: "It clogs and chokes the system.",
    what: "It catches dust before it reaches the machine. A blocked one makes the whole system work harder, and it can freeze.",
    you: "Yes. Swap it every month or two in summer.",
    price: "Free, if you do it",
  },
  {
    id: "handler",
    name: "Air handler",
    wrong: "The fan motor wears out.",
    what: "This cabinet pulls in warm air, cools it over a cold coil and pushes it back through the house.",
    you: "No. It holds live electrics and a coil that bends easily.",
    price: "$420 to $750",
  },
  {
    id: "drain",
    name: "Drain",
    wrong: "Algae blocks it and water backs up.",
    what: "It carries away the water your AC pulls out of the air. In Florida that can be gallons a day.",
    you: "Sometimes. A cup of white vinegar in the drain opening each month keeps it clear.",
    price: "$120 to $260",
  },
  {
    id: "lines",
    name: "Copper lines",
    wrong: "They leak refrigerant.",
    what: "Two pipes carry refrigerant between indoors and outdoors. If it’s low, it leaked. It doesn’t get used up.",
    you: "No. The law says you need a certificate to handle refrigerant.",
    price: "$350 to $900",
  },
  {
    id: "outdoor",
    name: "Outdoor unit",
    wrong: "A small part called a capacitor gives out.",
    what: "This is where the heat leaves your house. Florida sun is hard on it, and the capacitor is usually the first thing to go.",
    you: "No. The part holds a dangerous charge even with the power off.",
    price: "$180 to $420",
  },
  {
    id: "ducts",
    name: "Ducts",
    wrong: "They leak cold air into the attic.",
    what: "They carry the air to each room. If one room never gets cool, the duct is a good place to look.",
    you: "You can open the vents and move the sofa off them. Leaks are for us.",
    price: "$250 to $1,200",
  },
];
