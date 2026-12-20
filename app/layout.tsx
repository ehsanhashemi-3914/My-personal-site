import type { Metadata, Viewport } from "next";
import { Archivo, Noto_Kufi_Arabic, Vazirmatn } from "next/font/google";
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

/** Persian headings: an upright, architectural Kufi. */
const persianDisplay = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-fa-display",
  display: "swap",
});

/** Persian running text: drawn for reading at small sizes. */
const persianText = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-fa-text",
  display: "swap",
});

/**
 * The server always renders English. If the visitor chose Persian last time,
 * hide the page until React has swapped the language, so English never flashes.
 * globals.css reveals it after 1.5s regardless, in case scripts fail.
 */
const localeBoot = `try{if(localStorage.getItem("site-locale")==="fa"&&location.pathname==="/"){var h=document.documentElement;h.lang="fa";h.dir="rtl";h.setAttribute("data-locale","fa");h.setAttribute("data-pending","")}}catch(e){}`;

const title = `${profile.name.en} — ${profile.role.en}`;
const description =
  "Full-stack developer building complete web products — from the backend that runs them to the interface people feel. Portfolio, work samples and contact.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${profile.name.en}` },
  description,
  keywords: [
    "full-stack developer",
    "frontend developer",
    "backend developer",
    "Next.js",
    "React",
    "Mashhad",
    profile.name.en,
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
    locale: "en_US",
    alternateLocale: "fa_IR",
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
  themeColor: "#dde2e1",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-locale="en"
      className={`${latin.variable} ${persianDisplay.variable} ${persianText.variable}`}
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
