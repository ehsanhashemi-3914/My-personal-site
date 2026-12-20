"use client";

import { useDict, pick } from "@/lib/i18n/useDict";
import { digits } from "@/lib/utils";
import { profile } from "@/content/profile";

export function Footer() {
  const { d, locale } = useDict();

  return (
    <footer className="on-deep bg-deep text-[#b9cac9]">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-7 text-base">
          <p>
            © {digits(new Date().getFullYear(), locale)} {pick(profile.name, locale)}.{" "}
            {d.footer.rights}
          </p>
          <a href="#hero" className="text-link py-2">{d.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
