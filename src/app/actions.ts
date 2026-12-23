"use server";

import { Resend } from "resend";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { findJob } from "@/content/jobs";
import { visitSchema, type FormResult, type VisitInput } from "@/lib/forms";
import { hourIn, openDays, whenText } from "@/lib/slots";

const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;

/** `website` is a field people never see. Only bots fill it in. */
export async function requestVisit(input: VisitInput & { website?: string }): Promise<FormResult> {
  if (input?.website) return { ok: true };
  const parsed = visitSchema.safeParse(input);
  if (!parsed.success) {
    const [issue] = parsed.error.issues;
    return { ok: false, field: String(issue.path[0] ?? ""), message: issue.message };
  }
  if (isDemo) return { ok: true };

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, LEADS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !LEADS_EMAIL) {
    console.error("Email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }
  const v = parsed.data;
  const time = hourIn();
  const when = whenText(
    openDays(time).find((d) => d.id === v.day)!,
    v.slot,
  );
  const what = findJob(v.what)?.name;
  // "Today" means nothing once the email is a day old, so the date goes in too.
  const sent = new Date().toLocaleString("en-US", {
    timeZone: site.booking.timeZone,
    dateStyle: "full",
    timeStyle: "short",
  });
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: LEADS_EMAIL,
      subject: `${what}: ${v.name}, ${when}`,
      text: [
        `What: ${what}`,
        `When: ${when}`,
        `Name: ${v.name}`,
        `Mobile: ${v.phone}`,
        `Address: ${v.address}`,
        `Sent: ${sent}`,
      ].join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error("Email failed:", error instanceof Error ? error.message : "unknown");
    return { ok: false, message: callUs };
  }
}
