import { z } from "zod";
import { isAddress, isName, isPhone, messages } from "@/lib/checks";
import { hourIn, openDays, dayIds } from "@/lib/slots";
import { jobSlugs } from "@/content/jobs";

/** Checked again on the server, so nobody can skip the rules on the page. */
export const visitSchema = z
  .object({
    what: z.enum(jobSlugs, messages.what),
    day: z.enum(dayIds, messages.slot),
    slot: z.string(),
    name: z.string().trim().max(80, "That name is too long.").refine(isName, messages.name),
    phone: z.string().trim().max(30).refine(isPhone, messages.phone),
    address: z
      .string()
      .trim()
      .max(160, "That’s too long. The street address is enough.")
      .refine(isAddress, messages.address),
  })
  .refine((v) => openDays(hourIn()).some((d) => d.id === v.day && d.slots.includes(v.slot)), {
    path: ["slot"],
    message: "That time has just gone. Pick another.",
  });

export type VisitInput = z.input<typeof visitSchema>;
export type FormResult = { ok: true } | { ok: false; field?: string; message: string };
