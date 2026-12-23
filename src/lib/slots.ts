import { site } from "@/config/site";

export const dayIds = ["today", "tomorrow", "later"] as const;
export type DayId = (typeof dayIds)[number];
export type Day = { id: DayId; label: string; slots: string[] };

/** The day and hour where the company is, such as "Tue 23". */
export function hourIn(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: site.booking.timeZone,
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("weekday")} ${get("hour")}`;
}

/** 17 becomes "5 to 6 pm", and 11 becomes "11 to noon". */
export function windowText(start: number) {
  const end = start + 1;
  if (end === 12) return "11 to noon";
  return `${((start + 11) % 12) + 1} to ${((end + 11) % 12) + 1} ${end < 12 || end === 24 ? "am" : "pm"}`;
}

/** What can still be booked. Without a time, as on the server, everything is shown. */
export function openDays(time: string | null): Day[] {
  const { windows, notice } = site.booking;
  const [weekday, hour] = time ? time.split(" ") : ["", "-24"];
  const left = windows.filter((start) => start >= Number(hour) + notice);
  // By Friday, "this week" has run out.
  const later = weekday === "Fri" || weekday === "Sat" ? "Early next week" : "Later this week";
  const days: Day[] = [
    { id: "today", label: "Today", slots: left.map(windowText) },
    { id: "tomorrow", label: "Tomorrow", slots: windows.map(windowText) },
    { id: "later", label: later, slots: ["Mornings", "Afternoons", "Evenings"] },
  ];
  return days.filter((d) => d.slots.length);
}

export const whenText = (day: Day, slot: string) =>
  slot ? `${day.label}, ${slot.toLowerCase()}` : `${day.label}, no time yet`;
