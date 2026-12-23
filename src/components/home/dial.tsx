"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { COOL, HOT } from "@/lib/heat";

const cx = 230;
const cy = 222;
const radius = 196;

/** One mark for each degree from 74 to 96, around a half circle. */
const marks = Array.from({ length: HOT - COOL + 1 }, (_, i) => {
  const angle = (Math.PI * i) / (HOT - COOL);
  const point = (r: number) =>
    `${(cx - r * Math.cos(angle)).toFixed(1)} ${(cy - r * Math.sin(angle)).toFixed(1)}`;
  return `M${point(radius)}L${point(radius - (i % 2 ? 18 : 30))}`;
}).join("");

const turn = (t: number) => `rotate(${((t - COOL) / (HOT - COOL)) * 180} ${cx} ${cy})`;

type Props = { temp: number; onTurn: (temp: number) => void };

/** The thermostat. A real slider sits on top of the drawing, so keys and screen readers work. */
export function Dial({ temp, onTurn }: Props) {
  const hand = useRef<SVGGElement>(null);
  const number = useRef<SVGTextElement>(null);
  const climb = useRef<gsap.core.Tween>(null);

  // As the page opens, the dial climbs from 74 to 96. Taking hold of it stops the climb.
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const show = (t: number) => {
        hand.current?.setAttribute("transform", turn(t));
        if (number.current) number.current.textContent = `${t}°`;
      };
      const reading = { t: COOL };
      show(COOL);
      climb.current = gsap.to(reading, {
        t: HOT,
        duration: 1.7,
        ease: "power2.out",
        onUpdate: () => show(Math.round(reading.t)),
      });
      return () => {
        climb.current = null;
        show(HOT);
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div
      data-m="dial"
      className="relative aspect-[460/262] w-full max-w-100 rounded-3xl outline-offset-6 outline-ink has-focus-visible:outline-3"
    >
      <svg viewBox="0 0 460 262" aria-hidden="true" className="block size-full overflow-visible">
        <path d={marks} className="fill-none stroke-ink" strokeWidth="4" />
        <g ref={hand} transform={turn(temp)}>
          <path
            d={`M${cx - radius - 14} ${cy}H${cx - radius + 58}`}
            className="stroke-ink"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </g>
        <text
          ref={number}
          x={cx}
          y="212"
          textAnchor="middle"
          className="fill-ink font-wide text-[128px] font-[640] tracking-[-0.04em] font-stretch-[88%]"
        >
          {`${temp}°`}
        </text>
      </svg>
      <input
        type="range"
        min={COOL}
        max={HOT}
        value={temp}
        onChange={(e) => {
          climb.current?.progress(1);
          onTurn(Number(e.target.value));
        }}
        aria-label="Set the temperature"
        aria-valuetext={`${temp} degrees`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0"
      />
    </div>
  );
}
