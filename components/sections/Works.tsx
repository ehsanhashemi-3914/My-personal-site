"use client";

import Image from "next/image";
import { useStore } from "@/lib/store";
import { useDict, pick } from "@/lib/i18n/useDict";
import { works } from "@/content/works";

/** Samples on stone ledges. The price sits under each one, so they compare at a glance. */
export function Works() {
  const { d, locale } = useDict();
  const setOpenWork = useStore((s) => s.setOpenWork);

  return (
    <section id="works" className="section bg-wall-lit">
      <div className="wrap">
        <h2>{d.works.title}</h2>
        <p className="lead mt-4">{d.works.lead}</p>

        <ul className="shelf mt-14">
          {works.map((w) => (
            <li key={w.slug} className="shelf-item">
              {/* Mouse and touch shortcut; keyboards use the Details button below. */}
              <button
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={() => setOpenWork(w)}
                className="shelf-stand"
              >
                <span className="slab aspect-[3/2]">
                  {w.thumbnail ? (
                    <Image
                      src={w.thumbnail}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 420px"
                      className="object-cover"
                    />
                  ) : (
                    <span
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(130deg, ${w.accent[0]}, ${w.accent[1]})` }}
                    />
                  )}
                </span>
              </button>
              <div className="ledge" aria-hidden />

              <div className="px-[clamp(0.75rem,1.6vw,1.5rem)] pt-6">
                <h3>{pick(w.title, locale)}</h3>
                {pick(w.summary, locale).trim() && (
                  <p className="mt-1.5 text-base text-slate">{pick(w.summary, locale)}</p>
                )}
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-semibold">{pick(w.price, locale)}</p>
                  <button
                    type="button"
                    onClick={() => setOpenWork(w)}
                    aria-label={`${d.works.details}, ${pick(w.title, locale)}`}
                    className="text-link min-h-11 font-semibold text-firoozeh"
                  >
                    {d.works.details}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
