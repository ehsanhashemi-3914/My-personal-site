"use client";

import { useDict } from "@/lib/i18n/useDict";
import { Icon } from "@/components/ui/Icon";
import { profile } from "@/content/profile";

export function Footer() {
  const { d, locale } = useDict();
  const year = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US",
    {year: "numeric", timeZone: "Asia/Tehran"}).format(new Date());
  return (
    <footer>
      <div className="wrap footer-inner">
        <p>© {year} {profile.name[locale]}<span> · {d.footer.rights}</span></p>
        <a href="#hero">{d.footer.top} <Icon name="up" size={16} /></a>
      </div>
    </footer>
  );
}
