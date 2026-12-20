import type { SectionId } from "@/lib/store";

/** Order of the sections on the page. */
export const SECTION_IDS: SectionId[] = [
  "hero",
  "works",
  "about",
  "skills",
  "journey",
  "contact",
];

/** Text links in the nav. Contact is a button, and the name links home. */
export const NAV_SECTIONS: SectionId[] = ["works", "about", "skills", "journey"];
