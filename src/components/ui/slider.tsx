"use client";

import { Heat } from "./heading";

type Props = {
  label: string;
  /** The value the way people say it, such as "12 years". */
  text: string;
  t: number;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  size?: string;
};

export function Slider({
  label,
  text,
  t,
  min,
  max,
  step = 1,
  value,
  onChange,
  size = "text-figure",
}: Props) {
  return (
    <label className="block">
      <span className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
        <span>{label}</span>
        <Heat t={t} className={size}>
          {text}
        </Heat>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={text}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider"
      />
    </label>
  );
}
