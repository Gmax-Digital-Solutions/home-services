"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

/**
 * Runs the entrances. Add data-m to an element to use one. Each waits, paused at its first
 * frame, until it is a tenth of the way into view, plays once, and leaves nothing behind.
 */
const kinds: Record<string, (el: HTMLElement) => gsap.core.Animation> = {
  // A page's opening line comes up out of the page, a line at a time.
  rise: (el) =>
    gsap.timeline({ paused: true }).fromTo(
      el.children,
      { yPercent: 100, clipPath: "inset(-12% -6% 114% -6%)" },
      {
        yPercent: 0,
        clipPath: "inset(-12% -6% -34% -6%)",
        duration: 1.1,
        stagger: 0.13,
        ease: "power3.out",
        clearProps: "transform,clipPath",
      },
    ),
  // Headings arrive swollen by the heat, then tighten.
  swell: (el) =>
    gsap.fromTo(
      el,
      { scaleX: roomToSwell(el), transformOrigin: "0 50%" },
      {
        scaleX: 1,
        duration: 1.2,
        ease: "power3.out",
        clearProps: "transform,transformOrigin",
        paused: true,
      },
    ),
  // Photos start a little too large and ease back into their frames.
  settle: (el) =>
    gsap.fromTo(
      el,
      { scale: 1.1 },
      { scale: 1, duration: 2.4, ease: "power3.out", clearProps: "transform", paused: true },
    ),
  // The money bar pours in from the left.
  fill: (el) =>
    gsap.fromTo(
      el,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.9,
        ease: "power3.out",
        clearProps: "clipPath",
        paused: true,
      },
    ),
  // The readings start together and follow one clock. Each stops when it reaches its own hour.
  fall: (list) => {
    const items = Array.from(list.children) as HTMLElement[];
    const numbers = items.map((li) => li.querySelector<HTMLElement>("[aria-hidden] > *")!);
    const temps = items.map((li) => Number(li.dataset.temp));
    const drops = items.map((li) => parseFloat(getComputedStyle(li).paddingTop) || 0);
    const clock = { at: 0 };
    return gsap.to(clock, {
      at: items.length - 1,
      duration: 3,
      ease: "power1.out",
      paused: true,
      onUpdate: () => {
        const i = Math.min(items.length - 2, Math.floor(clock.at));
        const part = clock.at - i;
        const eased = part * part * (3 - 2 * part);
        const now = (values: number[]) => values[i] + (values[i + 1] - values[i]) * eased;
        items.forEach((li, j) => {
          const there = clock.at >= j;
          numbers[j].textContent = `${there ? temps[j] : Math.round(now(temps))}°`;
          li.style.transform = there ? "" : `translateY(${now(drops) - drops[j]}px)`;
        });
      },
    });
  },
};

/** How far a heading can stretch before it meets the words beside it or the edge. */
function roomToSwell(el: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const words = range.getBoundingClientRect();
  const page = document.documentElement.clientWidth;
  const next = (
    el.nextElementSibling ?? el.parentElement?.nextElementSibling
  )?.getBoundingClientRect();
  const beside =
    next && next.left >= words.right - 1 && next.top < words.bottom && next.bottom > words.top;
  const limit = beside ? next.left - 12 : page - (page > 860 ? 88 : 24);
  return Math.min(1.17, Math.max(1, 1 + (limit - words.right) / Math.max(1, words.width)));
}

/** Puts back the finished numbers if the page changes halfway through a fall. */
function finishFalls() {
  document.querySelectorAll<HTMLElement>('[data-m="fall"] > li').forEach((li) => {
    const number = li.querySelector("[aria-hidden] > *");
    if (number) number.textContent = `${li.dataset.temp}°`;
    li.style.transform = "";
  });
}

export function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const waiting = new Map<Element, gsap.core.Animation>();
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
            if (!isIntersecting && boundingClientRect.top > 0) return;
            waiting.get(target)?.play();
            observer.unobserve(target);
          }),
        { rootMargin: "0px 0px -10% 0px" },
      );
      const wait = (el: HTMLElement) => {
        const make = kinds[el.dataset.m ?? ""];
        if (!make) return;
        // Paused animations are drawn at their first frame, so nothing jumps.
        waiting.set(el, make(el).progress(0.0001).pause());
        observer.observe(el);
      };
      const all = Array.from(document.querySelectorAll<HTMLElement>("[data-m]"));
      const later = (el: HTMLElement) => el.matches('h2[data-m="swell"]');
      all.filter((el) => !later(el)).forEach(wait);

      // Section headings wait for the typeface, so the room beside them is measured with
      // the real letters.
      let gone = false;
      const slow = new Promise((ready) => setTimeout(ready, 1500));
      Promise.race([document.fonts.ready, slow]).then(() => {
        if (!gone) context.add(() => all.filter(later).forEach(wait));
      });
      return () => {
        gone = true;
        observer.disconnect();
        finishFalls();
      };
    });

    // From here on nothing waits for the script.
    document.documentElement.classList.remove("motion");
    return () => media.revert();
  }, [pathname]);

  return null;
}
