"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { images } from "@/config/images";
import { bookHref } from "@/config/site";
import { home } from "@/content/home";
import { cooling, COOL, HOT, typeAt } from "@/lib/heat";
import { useNames } from "@/components/demo/company";
import { Header } from "@/components/layout/header";
import { Lines } from "@/components/ui/heading";
import { Dial } from "./dial";

/** The home page around its thermostat: turning the dial cools the photo, words and page. */
export function Thermostat({ children }: { children: React.ReactNode }) {
  const [temp, setTemp] = useState(HOT);
  const { fill } = useNames();
  const heat = (temp - COOL) / (HOT - COOL);
  const say = home.say.find((s) => temp > s.above)?.text ?? "";

  return (
    <div className="relative isolate overflow-clip" style={{ backgroundImage: cooling(77) }}>
      <div
        aria-hidden="true"
        className="cooling absolute inset-0 -z-1"
        style={{ backgroundImage: cooling(HOT), opacity: heat }}
      />
      <div aria-hidden="true" className="first-photo absolute inset-x-0 top-0 -z-1">
        <Image
          src={images.coolBedroom.src}
          alt=""
          width={2200}
          height={1238}
          sizes="100vw"
          loading="eager"
          className="first-photo-cool absolute inset-0 size-full object-cover"
          style={{ objectPosition: images.coolBedroom.focus }}
        />
        <Image
          src={images.heat.src}
          alt=""
          width={2200}
          height={1457}
          sizes="100vw"
          preload
          className="cooling absolute inset-0 size-full object-cover"
          style={{ objectPosition: images.heat.focus, opacity: heat }}
        />
      </div>

      <Header />
      <main id="main">
        <section className="flex min-h-[calc(clamp(640px,min(66vw,100svh),1040px)-88px)] flex-wrap items-end justify-between gap-x-10 gap-y-7 px-gutter pt-10 pb-[clamp(36px,5vw,76px)]">
          <div className="min-w-0 flex-[1_1_560px]">
            <h1
              data-m="rise"
              className="swelling text-[clamp(60px,min(9.4vw,17svh),158px)] leading-[0.94] tracking-[-0.035em]"
              style={typeAt(temp)}
            >
              <Lines lines={home.headline} />
            </h1>
            <p
              aria-live="polite"
              className="mt-6 min-h-[3em] max-w-[25em] text-[clamp(19px,1.7vw,24px)] leading-[1.45] max-nav:max-w-[17em]"
            >
              {fill(say)}
            </p>
            <div className="mt-5.5 flex flex-wrap items-center gap-x-7 gap-y-2.5">
              <Link href={bookHref()} className="go">
                Get someone out today
              </Link>
              <Link href="#doing" className="py-3 link">
                Find out what’s wrong
              </Link>
            </div>
          </div>
          <div className="flex min-w-0 flex-[0_1_400px] flex-col gap-3.5 max-nav:gap-6">
            <Dial temp={temp} onTurn={setTemp} />
            <p className="max-w-100 text-center max-nav:order-first">Drag it down to 74.</p>
          </div>
        </section>
        {children}
      </main>
    </div>
  );
}
