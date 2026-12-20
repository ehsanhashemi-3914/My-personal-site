"use client";

import { useDict, pick } from "@/lib/i18n/useDict";
import { journey } from "@/content/journey";
import { digits } from "@/lib/utils";

/**
 * Not on the page at the moment: the dates in content/journey.ts were
 * placeholders. Once they are real, add <Journey /> back in app/(site)/page.tsx
 * and "journey" to both lists in lib/sections.ts.
 */
export function Journey() {
  const { d, locale } = useDict();

  return (
    <section id="journey" className="section stage">
      <div className="wrap">
        <h2>{d.journey.title}</h2>
        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((m) => (
            <li key={m.year}>
              <p className="figure text-4xl text-firoozeh">
                <time dateTime={m.year}>{digits(m.year, locale)}</time>
              </p>
              <h3 className="mt-4">{pick(m.title, locale)}</h3>
              <p className="mt-2 text-base text-slate">{pick(m.body, locale)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
