"use client";

import { useStore } from "@/lib/store";
import { Icon } from "./Icon";

export function LangToggle() {
  const locale = useStore((s) => s.locale);
  const setLocale = useStore((s) => s.setLocale);
  const next = locale === "en" ? "fa" : "en";
  return (
    <button type="button" lang={next} aria-label={next === "fa" ? "فارسی" : "English"}
      onClick={() => setLocale(next)} className="lang-toggle">
      <Icon name="globe" size={18} />
      {next === "fa" ? "فا" : "EN"}
    </button>
  );
}
