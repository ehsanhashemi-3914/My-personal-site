"use client";

import { useEffect, useRef, useState } from "react";
import { useStore, type SectionId } from "@/lib/store";
import { useDict } from "@/lib/i18n/useDict";
import { useScrollSpy } from "@/lib/hooks/useScrollSpy";
import { SECTION_IDS } from "@/lib/sections";
import { LangToggle } from "@/components/ui/LangToggle";
import { Icon, Monogram } from "@/components/ui/Icon";
import { profile } from "@/content/profile";

export function Nav() {
  const { d, locale } = useDict();
  const active = useStore((s) => s.activeSection);
  const [selected, setSelected] = useState<SectionId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  useScrollSpy(SECTION_IDS);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuToggle.current?.focus();
      }
    };
    const close = () => setOpen(false);
    const wide = window.matchMedia("(min-width: 900px)");
    wide.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Keep the destination highlighted while smooth scrolling past other links.
  useEffect(() => {
    if (!selected) return;
    let timer: number;
    const settle = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setSelected(null), 150);
    };
    settle();
    window.addEventListener("scroll", settle, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", settle);
    };
  }, [selected]);

  function changeTheme() {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    setLight(!light);
    try { localStorage.setItem("site-theme", next); } catch { /* Session only. */ }
  }

  return (
    <header className="site-header" data-solid={scrolled || open} data-open={open}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <a href="#main" className="btn btn-primary skip-link">{d.nav.skip}</a>
      <div className="wrap header-inner">
        <a href="#hero" onClick={() => setOpen(false)} aria-label={profile.name[locale]}><Monogram /></a>
        <div className="settings">
          <button type="button" className="theme-toggle" onClick={changeTheme}
            aria-label={light ? d.nav.dark : d.nav.light}>
            <Icon name={light ? "moon" : "sun"} size={21} />
          </button>
          <LangToggle />
          <button ref={menuToggle} type="button" className="menu-toggle" aria-expanded={open}
            aria-label={open ? d.nav.close : d.nav.menu} aria-controls="navigation" onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
        <nav id="navigation" aria-label={d.nav.menu}>
          {SECTION_IDS.map((id) => (
            <a key={id} href={`#${id}`} aria-current={(selected ?? active) === id ? "location" : undefined}
              onClick={() => { setSelected(id); setOpen(false); }}>{d.nav.links[id]}</a>
          ))}
        </nav>
      </div>
      {open && <div className="menu-backdrop" onClick={() => setOpen(false)} />}
    </header>
  );
}
