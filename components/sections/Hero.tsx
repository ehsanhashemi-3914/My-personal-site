"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { useDict, pick } from "@/lib/i18n/useDict";
import { works, type Work } from "@/content/works";

// WebGL needs a browser, and the headline should not wait for it.
const Showroom = dynamic(() => import("@/components/showroom/Showroom"), { ssr: false });

/** The first five samples stand in the hero; their order in /admin decides which. */
const onDisplay = works.slice(0, 5);

export function Hero() {
  const { d, locale, dir } = useDict();
  const setOpenWork = useStore((s) => s.setOpenWork);
  const [hovered, setHovered] = useState<Work | null>(null);
  const first = onDisplay[0];
  const named = hovered ?? first;

  return (
    <section
      id="hero"
      className="stage relative isolate overflow-hidden pt-16 lg:pt-0 lg:min-h-[min(100svh,58rem)]"
    >
      <div className="wrap pointer-events-none relative z-10 flex items-center pt-12 sm:pt-16 lg:min-h-[inherit] lg:pb-12 lg:pt-20">
        <div className="pointer-events-auto max-w-xl lg:w-[40%]">
          <h1>{d.hero.title}</h1>
          <p className="lead mt-6 lg:max-w-[26rem]">{d.hero.lead}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#works" className="btn btn-primary">{d.hero.ctaWork}</a>
            <a href="#contact" className="btn btn-plain">{d.hero.ctaContact}</a>
          </div>
          <p className="mt-8 text-base text-slate">{d.hero.note}</p>
        </div>
      </div>

      <div className="relative h-[68vw] max-h-[34rem] lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
        {first && (
          <Showroom
            works={onDisplay}
            rtl={dir === "rtl"}
            onHover={setHovered}
            onSelect={setOpenWork}
            fallback={
              first.thumbnail ? (
                <div className="flex h-full items-center justify-center p-8">
                  <span className="slab aspect-[3/2] w-4/5">
                    <Image src={first.thumbnail} alt="" fill sizes="60vw" className="object-cover" />
                  </span>
                </div>
              ) : null
            }
          />
        )}
        {/* Names whatever the pointer is on, like the label beside an exhibit. */}
        {named && (
          <p
            aria-hidden
            className="pointer-events-none absolute bottom-6 end-0 hidden w-[60%] justify-center gap-4 text-base lg:flex"
          >
            <span className="font-semibold">{pick(named.title, locale)}</span>
            <span className="text-slate">{pick(named.price, locale)}</span>
          </p>
        )}
      </div>
    </section>
  );
}
