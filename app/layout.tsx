import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata, Viewport } from "next";
import { Archivo, Vazirmatn } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/profile";
import { socials } from "@/content/socials";
import { siteUrl } from "@/lib/site";

/** Latin, headings and text: one family, set wider for headings (wdth axis). */
const latin = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-latin",
  display: "swap",
});

// Keep Vazirmatn available when a deployment has no licensed Pinar files.
const hasPinar = ["regular", "bold", "extrabold"].every(weight =>
  existsSync(join(process.cwd(), "public", "fonts", "pinar", weight + ".woff2"))
);
const persianText = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-fa-text",
  display: "swap",
});

// Apply saved preferences before paint. The local editor always uses Persian.
const localeBoot = `try{if(location.pathname==="/"){var h=document.documentElement;if(localStorage.getItem("site-theme")==="light")h.dataset.theme="light";if(localStorage.getItem("site-locale")==="en")h.setAttribute("data-pending","")}}catch(e){}`;

const title = `${profile.name.fa} | ${profile.role.fa}`;
const description =
  "سید احسان هاشمی، وایب‌کودر در مشهد. با کمک هوش مصنوعی بازی، اپلیکیشن، سایت و ابزارهای سفارشی می‌سازم. نمونه‌کارها را ببینید و از ایده‌تان بگویید.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${profile.name.en}` },
  description,
  keywords: [
    "وایب‌کدینگ",
    "ساخت بازی با هوش مصنوعی",
    "ساخت اپلیکیشن",
    "طراحی سایت",
    "Vibe coding",
    "AI-assisted development",
    "Mashhad",
    profile.name.en,
    profile.name.fa,
  ],
  authors: [{ name: profile.name.en }],
  creator: profile.name.en,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
    siteName: profile.name.en,
    locale: "fa_IR",
    alternateLocale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

/** Structured data so search engines understand who this page is about. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name.en,
  alternateName: profile.name.fa,
  jobTitle: profile.role.en,
  email: `mailto:${profile.email}`,
  telephone: profile.phone.tel,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Mashhad", addressCountry: "IR" },
  sameAs: socials
    .filter((s) => s.id !== "email" && s.id !== "phone")
    .map((s) => s.url),
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-locale="fa"
      data-pinar={hasPinar ? "true" : undefined}
      className={`${latin.variable} ${persianText.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: localeBoot }} />
        <script
          type="application/ld+json"
          // Serialised from our own constant — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
