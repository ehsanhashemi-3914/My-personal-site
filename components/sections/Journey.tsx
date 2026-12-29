"use client";

import Image from "next/image";
import { useState } from "react";
import { useDict } from "@/lib/i18n/useDict";
import { digits } from "@/lib/utils";
import { journey } from "@/content/journey";
import { Icon } from "@/components/ui/Icon";

export function Journey() {
  const { d, locale } = useDict();
  const [chapter, setChapter] = useState(0);
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="wrap story">
        <h2 id="journey-title">{d.journey.title}</h2>
        <ol className="chapters">
          {journey.map(({ image, year, title, body }, i) => {
            const active = i === chapter;
            return (
              <li key={image}>
                <h3>
                  <button type="button" aria-expanded={active} aria-disabled={active}
                    aria-controls={`chapter-${image}`} onClick={() => setChapter(i)}>
                    <span className="chapter-date">{year[locale]}</span>
                    <span>{title[locale]}</span>
                    <span className="chapter-toggle"><Icon name={active ? "minus" : "plus"} size={17} /></span>
                  </button>
                </h3>
                <div id={`chapter-${image}`} hidden={!active}>
                  <p>{body[locale]}</p>
                  <div className="chapter-photo">
                    <Image src={`/journey/${image}.webp`} alt="" fill unoptimized />
                    <span dir="ltr" aria-hidden="true">
                      {digits(String(i + 1).padStart(2, "0"), locale)} / {digits(String(journey.length).padStart(2, "0"), locale)}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
