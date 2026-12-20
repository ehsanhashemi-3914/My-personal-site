"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { useDict, pick } from "@/lib/i18n/useDict";
import { useScrollSpy } from "@/lib/hooks/useScrollSpy";
import { SECTION_IDS, NAV_SECTIONS } from "@/lib/sections";
import { LangToggle } from "@/components/ui/LangToggle";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

export function Nav() {
  const { d, locale } = useDict();
  const active = useStore((s) => s.activeSection);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-200",
        (scrolled || open) &&
          "bg-wall-lit shadow-[0_1px_0_#c5cdcc,0_8px_20px_rgb(23_33_36/0.1)]",
      )}
    >
      <a
        href="#works"
        className="btn btn-primary absolute start-4 top-2 z-10 -translate-y-24 focus:translate-y-0"
      >
        {d.nav.skip}
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a
          href="#hero"
          onClick={() => setOpen(false)}
          className="font-display text-base font-semibold sm:text-lg"
        >
          {pick(profile.name, locale)}
        </a>

        <nav aria-label={d.nav.menu} className="hidden items-center gap-8 text-base lg:flex">
          {NAV_SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "border-b-2 border-transparent py-1 transition-colors hover:text-firoozeh",
                active === id && "border-firoozeh text-firoozeh",
              )}
            >
              {d.nav.links[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <LangToggle />
          <a
            href="#contact"
            className="btn btn-primary !hidden !min-h-10 !px-5 !py-1 text-base lg:!inline-flex"
          >
            {d.nav.links.contact}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="min-h-11 px-2 text-base font-semibold lg:hidden"
          >
            {open ? d.nav.close : d.nav.menu}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" hidden={!open} aria-label={d.nav.menu} className="wrap pb-6 lg:hidden">
        {[...NAV_SECTIONS, "contact" as const].map((id) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            className="block border-t border-wall-shade py-3.5 font-display text-lg font-semibold"
          >
            {d.nav.links[id]}
          </a>
        ))}
      </nav>
    </header>
  );
}
