"use client";

import { useStore } from "@/lib/store";

/** With two languages one button is enough: it names the other, in that language. */
export function LangToggle() {
  const locale = useStore((s) => s.locale);
  const setLocale = useStore((s) => s.setLocale);
  const next = locale === "en" ? "fa" : "en";

  return (
    <button
      type="button"
      lang={next}
      onClick={() => setLocale(next)}
      className="min-h-11 px-2 text-base hover:text-firoozeh"
      style={{ fontFamily: next === "fa" ? "var(--font-fa-text)" : "var(--font-latin)" }}
    >
      {next === "fa" ? "فارسی" : "English"}
    </button>
  );
}
