"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useDict } from "@/lib/i18n/useDict";
import { profile } from "@/content/profile";
import { socials } from "@/content/socials";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Icon } from "@/components/ui/Icon";

function LocalTime() {
  const { locale } = useDict();
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", {
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Tehran",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, [locale]);

  return (
    <div className="location">
      <Icon name="pin" size={17} />
      {profile.location[locale]}
      {time && <bdi dir="ltr">{time}</bdi>}
    </div>
  );
}

export function Hero() {
  const { d, locale } = useDict();
  return (
    <section id="hero" aria-labelledby="name-title">
      <div className="hero-photo">
        <Image src="/portraits/workspace.webp" alt={profile.name[locale]} fill priority unoptimized />
      </div>
      <div className="wrap intro">
        <div className="hero-text">
          <p className="availability">{d.hero.note}</p>
          <h1 id="name-title">{profile.name[locale]}</h1>
          <p className="profession">
            {d.hero.profession} <span>{d.hero.role}</span>
          </p>
          <p className="hero-description">{d.hero.lead}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">{d.hero.ctaContact}<Icon name="arrow" /></a>
            <a href="#works" className="btn btn-plain">{d.hero.ctaWork}<Icon name="grid" size={18} /></a>
          </div>
        </div>
      </div>
      <div className="wrap hero-bottom">
        <div className="hero-socials">
          {socials.filter(s => s.id !== "phone").map(s => (
            <a key={s.id} href={s.url} aria-label={s.label} title={s.label}
              target={s.url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
              <SocialIcon id={s.id} />
            </a>
          ))}
        </div>
        <a className="scroll-cue" href="#about" aria-label={d.nav.links.about}><Icon name="down" /></a>
        <LocalTime />
      </div>
    </section>
  );
}
