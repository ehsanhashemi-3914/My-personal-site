"use client";

import { useDict, pick } from "@/lib/i18n/useDict";
import { journey } from "@/content/journey";

export function Journey() {
  const { d, locale } = useDict();

  return (
    <section id="journey" className="section stage">
      <div className="wrap">
        <h2>{d.journey.title}</h2>
        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((m) => (
            <li key={m.year.en}>
              <p className="figure text-2xl text-firoozeh">
                {pick(m.year, locale)}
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
