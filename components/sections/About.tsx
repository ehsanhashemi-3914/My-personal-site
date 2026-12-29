"use client";

import Image from "next/image";
import { useDict } from "@/lib/i18n/useDict";
import { profile } from "@/content/profile";
import { Icon } from "@/components/ui/Icon";

export function About() {
  const { d, locale } = useDict();
  return (
    <section className="section" id="about">
      <div className="wrap about-layout">
        <div className="about-photo">
          <Image src="/portraits/coding.webp" alt={locale === "fa" ? "احسان در حال برنامه‌نویسی" : "Ehsan coding"}
            fill sizes="(max-width: 760px) 90vw, 46vw" />
        </div>
        <div className="about-text">
          <p className="eyebrow">{d.nav.links.about}</p>
          <h2>{d.about.title}</h2>
          <p>{d.about.body}</p>
          <p>{d.about.body2}</p>
          <a className="btn btn-plain" href={profile.resumeUrl[locale]} download>
            {d.contact.resume}<Icon name="download" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
