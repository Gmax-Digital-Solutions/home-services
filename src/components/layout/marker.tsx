"use client";

import { useEffect, useRef } from "react";
import { COOL } from "@/lib/heat";

/** Rides down the scale as the page scrolls, and reads the temperature. */
export function Marker({ from }: { from: number }) {
  const marker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const el = marker.current;
      if (!el?.parentElement) return;
      const scale = el.parentElement.getBoundingClientRect();
      const { top, height } = el.getBoundingClientRect();
      const way = (top - scale.top) / Math.max(1, scale.height - height);
      const t = from - (from - COOL) * Math.min(1, Math.max(0, way));
      el.textContent = `${Math.round(t)}°`;
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [from]);

  return (
    <div
      ref={marker}
      className="sticky top-[46vh] float-right rounded-l-button bg-ink py-3.5 pr-3.5 pl-4.5 text-[24px] text-white max-nav:hidden"
    >
      {from}°
    </div>
  );
}
