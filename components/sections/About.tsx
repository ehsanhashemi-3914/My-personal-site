"use client";

import Image from "next/image";
import { useDict, pick } from "@/lib/i18n/useDict";
import { profile } from "@/content/profile";

export function About() {
  const { d, locale } = useDict();

  return (
    <section id="about" className="section stage">
      <div className="wrap grid items-center gap-12 md:grid-cols-[minmax(0,22rem)_1fr] lg:gap-24">
        {/* a mounted print */}
        <figure className="stone max-w-[22rem] p-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[3px]">
            <Image
              src={profile.portrait}
              alt={pick(profile.name, locale)}
              fill
              sizes="352px"
              className="scale-[1.03] object-cover object-[50%_35%]"
            />
          </div>
          <figcaption className="px-1 pb-1 pt-4">
            <span className="block font-display text-lg font-semibold leading-snug">
              {pick(profile.name, locale)}
            </span>
            <span className="block text-base text-slate">{pick(profile.role, locale)}</span>
            <span className="block text-base text-slate">{pick(profile.location, locale)}</span>
          </figcaption>
        </figure>

        <div>
          <h2>{d.about.title}</h2>
          <p className="mt-6 max-w-[38rem] text-lg">{d.about.body}</p>
          <p className="mt-4 max-w-[38rem] text-slate">{d.about.body2}</p>
        </div>
      </div>
    </section>
  );
}
