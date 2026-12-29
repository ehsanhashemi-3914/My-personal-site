"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { dirFor } from "@/lib/i18n/useDict";
import { profile } from "@/content/profile";

export function LocaleSync() {
  const locale = useStore((s) => s.locale);
  const setLocale = useStore((s) => s.setLocale);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("site-locale") === "en") setLocale("en");
    } catch { /* Private browsing can block storage. */ }
    setReady(true);
  }, [setLocale]);

  useEffect(() => {
    if (!ready) return;
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dirFor(locale);
    html.dataset.locale = locale;
    document.title = profile.name[locale] + " | " + profile.role[locale];
    html.removeAttribute("data-pending");
    try { localStorage.setItem("site-locale", locale); } catch { /* Session only. */ }
  }, [locale, ready]);

  return null;
}
