"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { requestVisit } from "@/app/actions";
import { dollars, phoneHref, site } from "@/config/site";
import { book } from "@/content/book";
import { findJob, jobs } from "@/content/jobs";
import { isAddress, isName, isPhone, listOf, messages } from "@/lib/checks";
import { colorAt, COOL } from "@/lib/heat";
import { hourIn, openDays, whenText, type DayId } from "@/lib/slots";
import { Header } from "@/components/layout/header";
import { Heat } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { Ruled } from "@/components/ui/ruled";
import { Trap, trapped } from "./trap";

/** The hour in Florida is worked out in the browser, so a page built last week still knows it. */
const useHour = () =>
  useSyncExternalStore(
    () => () => {},
    () => hourIn(),
    () => null,
  );

/** Links like /book?what=ice arrive with that problem already picked. */
export function BookFromLink({ isDemo }: { isDemo: boolean }) {
  return <BookForm isDemo={isDemo} asked={findJob(useSearchParams().get("what"))?.slug} />;
}

type Field = "name" | "phone" | "address";
const checks: Record<Field, (v: string) => boolean> = {
  name: isName,
  phone: isPhone,
  address: isAddress,
};

export function BookForm({ isDemo, asked = "" }: { isDemo: boolean; asked?: string }) {
  const days = openDays(useHour());
  const [what, setWhat] = useState(asked);
  const [dayId, setDay] = useState<DayId | "">("");
  const [chosenSlot, setSlot] = useState("");
  const [details, setDetails] = useState<Record<Field, string>>({
    name: "",
    phone: "",
    address: "",
  });
  const [tried, setTried] = useState(false);
  const [refusal, setRefusal] = useState("");
  const [done, setDone] = useState(false);
  const [sending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);

  const job = findJob(what);
  const day = days.find((d) => d.id === dayId) ?? days[0];
  const slot = day.slots.includes(chosenSlot) ? chosenSlot : "";
  const wrong = (Object.keys(checks) as Field[]).filter((f) => !checks[f](details[f]));
  const answered = [!!job, !!slot, !wrong.length].filter(Boolean).length;
  const { temp, text } = done ? { temp: COOL, text: "" } : book.progress[answered];

  const missing = [
    !job && "what it’s doing",
    !slot && "a time",
    wrong.length > 0 && "your details",
  ].filter((x) => typeof x === "string");
  const problem = tried && missing.length ? `We still need ${listOf(missing)}.` : refusal;

  useEffect(() => {
    if (!done) return;
    window.scrollTo(0, 0);
    result.current?.focus({ preventScroll: true });
  }, [done]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const website = trapped(event.currentTarget);
    setTried(true);
    setRefusal("");
    if (missing.length) {
      const first = !job ? "what" : !slot ? "slot" : wrong[0];
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    start(async () => {
      try {
        const answer = await requestVisit({ what, day: day.id, slot, ...details, website });
        if (answer.ok) {
          setTried(false);
          setDone(true);
        } else setRefusal(answer.message);
      } catch {
        setRefusal("We couldn’t send that. Check your connection and try again.");
      }
    });
  }

  const visit = dollars(site.prices.visit);
  const cost = !job?.cost
    ? `${visit}, off the bill if you go ahead`
    : job.cost === "plan"
      ? `${dollars(site.prices.plan)} a month, stop whenever you like`
      : job.cost;
  const summary = [
    ["What", job?.name ?? "Not picked yet"],
    ["When", whenText(day, slot)],
    ["Where", details.address.trim() || "Not filled in yet"],
    ["What it costs", cost],
  ];

  const field = (name: Field, label: string, type: string, autoComplete: string, max: number) => {
    const bad = tried && wrong.includes(name);
    return (
      <label className="block min-w-0 flex-[1_1_250px]">
        <span className="font-semibold">{label}</span>
        <input
          name={name}
          type={type}
          autoComplete={autoComplete}
          maxLength={max}
          value={details[name]}
          onChange={(e) => setDetails({ ...details, [name]: e.target.value })}
          aria-invalid={bad}
          aria-describedby={bad ? `${name}-error` : undefined}
          className="field"
        />
        {bad && (
          <span id={`${name}-error`} className="mt-1.5 block font-semibold">
            {messages[name]}
          </span>
        )}
      </label>
    );
  };

  const chip = "chip min-h-13.5 rounded-button px-4.5 py-3 text-body";

  return (
    <div
      className="relative transition-[background-color] duration-900 motion-reduce:transition-none"
      style={{ backgroundColor: colorAt(temp) }}
    >
      <Header />
      <main id="main" className="px-gutter pt-[clamp(24px,3.4vw,52px)] pb-gap">
        {done ? (
          <>
            <div ref={result} tabIndex={-1} className="shadow-none outline-none">
              <Heat
                as="h1"
                t={74}
                className="max-w-[9em] text-[clamp(50px,7.8vw,130px)] leading-none tracking-[-0.032em]"
              >
                {book.done.title}
              </Heat>
            </div>
            <div className="mt-[clamp(30px,3.6vw,56px)] flex flex-wrap items-start gap-x-column gap-y-9">
              <Photo
                image="coolBedroom"
                focus="76% 40%"
                sizes="(width < 861px) 90vw, 58vw"
                className="h-[clamp(300px,40vw,640px)] min-w-0 flex-[1.5_1_440px] rounded-card"
              />
              <div className="flex min-w-0 flex-[1_1_320px] flex-col items-start gap-6">
                <Heat as="p" t={75} className="text-answer text-balance">
                  {`${whenText(day, slot)}, at ${details.address.trim()}.`}
                </Heat>
                <p>
                  We’ll text {details.phone.trim()} with a name and a photo when someone sets off.
                </p>
                <Ruled
                  t={75}
                  items={[{ title: book.done.tipTitle, text: job?.tip ?? "" }, ...book.done.tips]}
                />
                <button type="button" onClick={() => setDone(false)} className="go">
                  Change something
                </button>
              </div>
            </div>
            {isDemo && <p className="mt-11">{book.done.demo}</p>}
          </>
        ) : (
          <>
            <Heat
              as="h1"
              t={92}
              className="max-w-[11em] text-[clamp(48px,7.3vw,122px)] leading-none tracking-[-0.032em]"
            >
              {book.headline}
            </Heat>
            <div className="mt-[clamp(30px,3.6vw,56px)] flex flex-wrap items-start gap-x-[clamp(32px,5vw,80px)] gap-y-10">
              <form
                id="book"
                ref={form}
                onSubmit={submit}
                noValidate
                className="min-w-0 flex-[1.7_1_460px]"
              >
                <Question title={book.what.title} t={85}>
                  <div className="flex flex-wrap gap-2.5">
                    {jobs.map((j) => (
                      <button
                        key={j.slug}
                        name="what"
                        type="button"
                        aria-pressed={j.slug === what}
                        onClick={() => setWhat(j.slug)}
                        className={chip}
                      >
                        {j.name}
                      </button>
                    ))}
                  </div>
                  <p aria-live="polite" className="mt-4.5 min-h-[3em] max-w-[34em]">
                    {job?.tip ?? book.what.tip}
                  </p>
                </Question>
                <Question title={book.when.title} t={82}>
                  <div role="group" aria-label="Day" className="flex flex-wrap gap-2.5">
                    {days.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        aria-pressed={d === day}
                        onClick={() => {
                          setDay(d.id);
                          setSlot("");
                        }}
                        className={chip}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                  <div role="group" aria-label="Time" className="mt-3.5 flex flex-wrap gap-2.5">
                    {day.slots.map((s) => (
                      <button
                        key={s}
                        name="slot"
                        type="button"
                        aria-pressed={s === slot}
                        onClick={() => setSlot(s)}
                        className={chip}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </Question>
                <Question title={book.where.title} t={79}>
                  <div className="flex flex-wrap gap-5">
                    {field("name", "Your name", "text", "name", 80)}
                    {field("phone", "Mobile number", "tel", "tel", 30)}
                    <div className="flex-[1_1_100%]">
                      {field("address", "Address", "text", "street-address", 160)}
                    </div>
                  </div>
                  <p className="mt-4.5 max-w-[36em]">
                    {book.where.note}{" "}
                    <Link href="/privacy" className="link">
                      How we handle it
                    </Link>
                  </p>
                </Question>
                <Trap />
              </form>
              <aside
                aria-label="Your visit so far"
                className="on-ink flex min-w-0 flex-[1_1_340px] flex-col gap-6 rounded-card bg-ink p-[clamp(26px,2.8vw,42px)] text-white"
              >
                <Heat
                  as="p"
                  t={76}
                  className="text-[clamp(110px,12.5vw,200px)] leading-[0.86] tracking-[-0.05em]"
                >
                  {`${temp}°`}
                </Heat>
                <p aria-live="polite">{text}</p>
                <dl>
                  {summary.map(([label, value]) => (
                    <div key={label} className="border-t-2 border-mid py-3">
                      <dt className="text-mist">{label}</dt>
                      <dd className="mt-0.5 text-[21px] font-semibold wrap-anywhere">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div>
                  <button
                    type="submit"
                    form="book"
                    disabled={sending}
                    className="go-white min-h-15 w-full text-[20px]"
                  >
                    {sending ? "Sending" : book.button}
                  </button>
                  <p role="alert" className="mt-3.5 min-h-[1.5em]">
                    {problem}
                  </p>
                </div>
              </aside>
            </div>
            <p className="mt-11 max-w-[44em]">
              <strong>Rather talk?</strong> Call{" "}
              <a href={phoneHref} className="link">
                {site.contact.phone}
              </a>
              , every day from {site.contact.hours}. {book.smoke}
            </p>
          </>
        )}
      </main>
    </div>
  );
}

function Question({ title, t, children }: { title: string; t: number; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0 border-t-2 border-ink pt-6.5 pb-10">
      <legend className="float-left mb-5 w-full">
        <Heat t={t} className="text-answer">
          {title}
        </Heat>
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}
