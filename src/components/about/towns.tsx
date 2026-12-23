"use client";

import { useState } from "react";
import { about } from "@/content/about";
import { useNames } from "@/components/demo/company";
import { Heat } from "@/components/ui/heading";

export function Towns() {
  const { towns, generic, note } = about.area;
  const { fill, moved } = useNames();
  const [chosen, choose] = useState(0);
  const list = moved ? generic : towns;
  const town = list[chosen] ?? list[0];
  return (
    <div>
      <div role="group" aria-label="Pick your town" className="flex flex-wrap gap-2">
        {list.map((x, i) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={x === town}
            onClick={() => choose(i)}
            className="chip"
          >
            {fill(x.name)}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-6.5">
        <Heat as="p" t={75} className="text-answer text-balance">
          {`Yes. ${fill(town.name)} is about ${town.minutes} minutes from us.`}
        </Heat>
      </div>
      <p className="mt-2.5">{note}</p>
    </div>
  );
}
